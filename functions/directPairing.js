const path = require("path");
const fs = require("fs");
const os = require("os");
const crypto = require("crypto");
const pino = require("pino");
const NodeCache = require("node-cache");
const QRCode = require("qrcode");
const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, makeCacheableSignalKeyStore, Browsers } = require("@whiskeysockets/baileys");
const activeSockets = require("./activeSockets");
const sessions = new Map();
const cleanPhone = value => String(value || "").replace(/[^0-9]/g, "");

async function create(botId, phone, targetDir) {
  const id = crypto.randomUUID();
  const dir = path.join(os.tmpdir(), "difasi-pair-" + id);
  fs.mkdirSync(dir, { recursive: true });
  const { state, saveCreds } = await useMultiFileAuthState(dir);
  const { version } = await fetchLatestBaileysVersion();
  const session = { id, botId, dir, targetDir, state, saveCreds, sock: null, code: null, qr: null, qrVersion: 0, paired: false, error: null, finishing: false, createdAt: Date.now() };
  const sock = makeWASocket({
    version, logger: pino({ level: "silent" }), printQRInTerminal: false,
    browser: Browsers.android("14"),
    auth: { creds: state.creds, keys: makeCacheableSignalKeyStore(state.keys, pino({ level: "silent" })) },
    markOnlineOnConnect: false, syncFullHistory: false,
    msgRetryCounterCache: new NodeCache(), connectTimeoutMs: 60000, defaultQueryTimeoutMs: 60000
  });
  session.sock = sock;
  sock.ev.on("creds.update", saveCreds);
  sock.ev.on("connection.update", async update => {
    try {
      if (update.qr) { session.qr = await QRCode.toDataURL(update.qr, { margin: 1, width: 320 }); session.qrVersion++; }
      if (update.connection === "open") { session.paired = true; session.qr = null; }
      if (update.connection === "close" && !session.paired) session.error = update.lastDisconnect?.error?.message || "WhatsApp disconnected before pairing completed";
    } catch (error) { session.error = error.message; }
  });
  sessions.set(id, session);
  if (phone) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1200));
      session.code = await sock.requestPairingCode(cleanPhone(phone));
    } catch (error) {
      await close(id, true);
      throw new Error(error.message || "WhatsApp could not issue a pairing code");
    }
  }
  return session;
}
async function close(id, removeFiles = false) {
  const session = sessions.get(id);
  if (!session) return;
  sessions.delete(id);
  try { session.sock?.end(new Error("Pairing session closed")); } catch {}
  try { session.sock?.ws?.close(); } catch {}
  if (removeFiles) try { fs.rmSync(session.dir, { recursive: true, force: true }); } catch {}
}
function get(id) { return sessions.get(id) || null; }

async function finish(id, token, phone, manager, tokenStore) {
  const session = get(id);
  if (!session) throw new Error("Pairing session expired. Start again.");
  const started = Date.now();
  while (!session.paired && !session.error && Date.now() - started < 240000) await new Promise(resolve => setTimeout(resolve, 800));
  if (session.error) throw new Error(session.error);
  if (!session.paired || !session.state.creds?.me?.id) throw new Error("Pairing was not completed. Link the device in WhatsApp and try again.");
  const { botId, dir, targetDir } = session;
  try { await session.saveCreds?.(); } catch {}
  try { session.sock?.end(); } catch {}
  await new Promise(resolve => setTimeout(resolve, 300));
  const master = botId === "master" ? require("./masterSession") : null;
  if (master) master.beginReplace?.();
  try {
    await activeSockets.shutdown(botId, { logout: false });
    if (botId !== "master" && manager?.stopBot) try { await manager.stopBot(botId); } catch {}
    const backup = targetDir + ".pair-backup-" + Date.now();
    try {
      if (fs.existsSync(targetDir)) fs.renameSync(targetDir, backup);
      fs.renameSync(dir, targetDir);
      if (fs.existsSync(backup)) fs.rmSync(backup, { recursive: true, force: true });
    } catch (error) {
      if (!fs.existsSync(targetDir) && fs.existsSync(backup)) try { fs.renameSync(backup, targetDir); } catch {}
      throw error;
    } finally { try { fs.rmSync(dir, { recursive: true, force: true }); } catch {} }
    await close(id, false);
    const number = cleanPhone(phone) || session.state.creds.me.id.split(":")[0].split("@")[0];
    if (number) tokenStore.linkPhone(token, number);
    tokenStore.setStatus(token, "PAIRING");
    if (botId === "master") {
      master.endReplace?.();
      await master.restartMasterAfterPair(manager.commands, manager);
    } else {
      await manager.startExistingBot(botId);
    }
  } finally {
    if (master) master.endReplace?.();
  }
  return true;
}
async function pairForCli(botId, phone, targetDir, onCode) {
  const session = await create(botId, phone, targetDir);
  if (session.code && onCode) onCode(session.code);
  const started = Date.now();
  while (!session.paired && !session.error && Date.now() - started < 240000) await new Promise(resolve => setTimeout(resolve, 800));
  if (session.error) { await close(session.id, true); throw new Error(session.error); }
  if (!session.paired || !session.state.creds?.me?.id) { await close(session.id, true); throw new Error("Pairing timed out or was not completed."); }
  try { await session.saveCreds?.(); } catch {}
  try { session.sock?.end(); } catch {}
  await new Promise(resolve => setTimeout(resolve, 300));
  fs.mkdirSync(path.dirname(targetDir), { recursive: true });
  const backup = targetDir + ".pair-backup-" + Date.now();
  try {
    if (fs.existsSync(targetDir)) fs.renameSync(targetDir, backup);
    fs.renameSync(session.dir, targetDir);
    if (fs.existsSync(backup)) fs.rmSync(backup, { recursive: true, force: true });
  } catch (error) {
    if (!fs.existsSync(targetDir) && fs.existsSync(backup)) try { fs.renameSync(backup, targetDir); } catch {}
    await close(session.id, true);
    throw error;
  }
  await close(session.id, false);
  return true;
}
function cleanup() {
  for (const [id, session] of sessions) if (!session.finishing && Date.now() - session.createdAt > 240000) close(id, true);
}
module.exports = { create, get, finish, close, cleanup, pairForCli };
