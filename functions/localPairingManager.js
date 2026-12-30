const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");
const pino = require("pino");
const QRCode = require("qrcode");
const {
  default: makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  Browsers
} = require("@whiskeysockets/baileys");
const storagePaths = require("./storagePaths");

const MAX_AGE_MS = 3 * 60 * 1000;
const sessions = new Map();

function cleanPhone(value) {
  return String(value || "").replace(/[^0-9]/g, "");
}

function safeStop(sock) {
  try { sock?.ws?.close(); } catch {}
  try { sock?.end?.(new Error("Pairing session closed")); } catch {}
  try { sock?.ev?.removeAllListeners?.(); } catch {}
}

function getSession(sessionId, token) {
  const session = sessions.get(sessionId);
  if (!session || session.token !== token || session.expiresAt <= Date.now()) return null;
  return session;
}

async function createPairingSession({ token, botId, phone, mode }) {
  if (!token || !botId || !["phone", "qr"].includes(mode)) throw new Error("Invalid pairing request");
  const normalizedPhone = cleanPhone(phone);
  if (mode === "phone" && normalizedPhone.length < 9) throw new Error("Invalid phone number");
  const sessionId = crypto.randomBytes(18).toString("hex");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-pair-"));
  const auth = await useMultiFileAuthState(dir);
  const { version } = await fetchLatestBaileysVersion();
  const sock = makeWASocket({
    version,
    logger: pino({ level: "fatal" }),
    printQRInTerminal: false,
    browser: Browsers.android("14"),
    auth: auth.state,
    markOnlineOnConnect: false,
    syncFullHistory: false,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 60000,
    keepAliveIntervalMs: 10000
  });
  const session = {
    sessionId, token, botId, mode, phone: normalizedPhone || null, dir, sock,
    saveCreds: auth.saveCreds, code: null, qr: null, qrImage: null,
    paired: false, error: null, claimed: false, expiresAt: Date.now() + MAX_AGE_MS,
    codeRequested: false, qrVersion: 0
  };
  sessions.set(sessionId, session);
  sock.ev.on("creds.update", async () => {
    try { await auth.saveCreds(); } catch (error) { session.error = "Could not save pairing credentials"; }
    const creds = sock.authState?.creds || auth.state.creds;
    if (creds?.registered === true && creds?.me?.id) session.paired = true;
  });
  sock.ev.on("connection.update", async update => {
    if (update.qr && mode === "qr") {
      session.qr = update.qr;
      session.qrVersion += 1;
      try { session.qrImage = await QRCode.toDataURL(update.qr); }
      catch { session.error = "Could not render QR code"; }
    }
    if (mode === "phone" && !session.codeRequested && (update.connection === "connecting" || update.qr)) {
      session.codeRequested = true;
      try {
        await new Promise(resolve => setTimeout(resolve, 1500));
        if (!session.paired && !session.error) session.code = await sock.requestPairingCode(normalizedPhone);
      } catch (error) {
        session.error = "Could not generate pairing code. Please retry.";
      }
    }
    const creds = sock.authState?.creds || auth.state.creds;
    if (creds?.registered === true && creds?.me?.id) session.paired = true;
    if (update.connection === "close" && !session.paired) {
      const reason = update.lastDisconnect?.error?.output?.statusCode;
      if (reason) session.error = "WhatsApp connection closed before pairing completed";
    }
  });
  return { success: true, sessionId, botId };
}

async function readStatus(session) {
  if (session.paired) return { status: "already_paired" };
  if (session.error) return { error: session.error };
  if (session.mode === "phone") return session.code ? { code: session.code } : { status: "pending" };
  if (!session.qrImage) return { status: "pending" };
  return { qr: session.qrImage, qrVersion: session.qrVersion };
}

async function waitUntilPaired(session) {
  const deadline = Math.min(session.expiresAt, Date.now() + MAX_AGE_MS);
  while (Date.now() < deadline) {
    const creds = session.sock.authState?.creds;
    if (creds?.registered === true && creds?.me?.id) {
      session.paired = true;
      return creds;
    }
    if (session.error) throw new Error(session.error);
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  throw new Error("Pairing timed out. Please start again.");
}

async function installSession(session, { manager, commands, tokenStore, activeSockets }) {
  const creds = await waitUntilPaired(session);
  if (session.claimed) throw new Error("Pairing session already claimed");
  session.claimed = true;
  await session.saveCreds();
  const isMaster = session.botId === "master";
  const target = isMaster
    ? storagePaths.SESSION_DIR
    : path.join(manager.sessionsDir, session.botId);
  const parent = path.dirname(target);
  const stage = path.join(parent, ".difasi-stage-" + crypto.randomBytes(8).toString("hex"));
  const backup = path.join(parent, ".difasi-backup-" + crypto.randomBytes(8).toString("hex"));
  let oldMoved = false;
  let newInstalled = false;
  const previousTokenState = tokenStore.getToken(session.token);
  if (!previousTokenState) throw new Error("DIFASI token disappeared before session installation");

  async function waitForStarted() {
    const deadline = Date.now() + 20000;
    while (Date.now() < deadline) {
      if (isMaster ? activeSockets.get("master") : manager.bots.has(session.botId)) return true;
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    throw new Error("New WhatsApp session was saved but DIFASI did not start it");
  }

  try {
    fs.mkdirSync(parent, { recursive: true });
    fs.cpSync(session.dir, stage, { recursive: true });
    const stagedCreds = JSON.parse(fs.readFileSync(path.join(stage, "creds.json"), "utf8"));
    if (!stagedCreds?.registered || !stagedCreds?.me?.id || stagedCreds.me.id !== creds.me.id) {
      throw new Error("WhatsApp did not provide a complete registered session");
    }
    const number = creds.me.id.split(":")[0].split("@")[0];
    const existingToken = tokenStore.getTokenForPhone(number);
    if (existingToken && existingToken !== session.token) {
      throw new Error("This WhatsApp number is already linked to another DIFASI bot token");
    }

    if (isMaster) {
      const master = require("./masterSession");
      master.beginReplace?.();
      await activeSockets.shutdown("master", { logout: false });
    } else {
      await manager.stopBot(session.botId);
    }

    if (fs.existsSync(target)) {
      fs.renameSync(target, backup);
      oldMoved = true;
    }
    fs.renameSync(stage, target);
    newInstalled = true;

    if (isMaster) {
      const master = require("./masterSession");
      await master.restartMasterAfterPair(commands, manager);
      master.endReplace?.();
    } else {
      await manager.startExistingBot(session.botId);
    }
    await waitForStarted();

    const linked = tokenStore.linkPhone(session.token, number);
    if (!linked?.ok) throw new Error("Could not link the WhatsApp number to its DIFASI token");
    tokenStore.setStatus(session.token, "LIVE");
    if (oldMoved) fs.rmSync(backup, { recursive: true, force: true });
    return { success: true };
  } catch (error) {
    if (newInstalled) {
      if (isMaster) await activeSockets.shutdown("master", { logout: false });
      else await manager.stopBot(session.botId);
      fs.rmSync(target, { recursive: true, force: true });
    }
    if (oldMoved && fs.existsSync(backup)) fs.renameSync(backup, target);
    if (isMaster) {
      try { require("./masterSession").endReplace?.(); } catch {}
      if (oldMoved) {
        try { await require("./masterSession").restartMasterAfterPair(commands, manager); } catch {}
      }
    } else if (oldMoved) {
      try { await manager.startExistingBot(session.botId); } catch {}
    }
    try {
      tokenStore.restoreTokenState(session.token, previousTokenState);
    } catch (restoreError) {
      console.error("[DIFASI pairing] Could not restore previous token state:", restoreError.message);
    }
    throw error;
  } finally {
    try { fs.rmSync(stage, { recursive: true, force: true }); } catch {}
  }
}

function remove(sessionId) {
  const session = sessions.get(sessionId);
  if (!session) return false;
  sessions.delete(sessionId);
  safeStop(session.sock);
  try { fs.rmSync(session.dir, { recursive: true, force: true }); } catch {}
  return true;
}

function cleanupExpired() {
  for (const [id, session] of sessions) {
    if (session.expiresAt <= Date.now()) remove(id);
  }
}

setInterval(cleanupExpired, 30000).unref?.();

module.exports = {
  createPairingSession,
  getSession,
  readStatus,
  installSession,
  remove
};
