const fs = require("fs");
const path = require("path");
const readline = require("readline");
const pino = require("pino");
const NodeCache = require("node-cache");
const chalk = require("chalk");
const {
  default: makeWASocket,
  useMultiFileAuthState,
  DisconnectReason,
  fetchLatestBaileysVersion,
  makeCacheableSignalKeyStore,
  delay,
  Browsers
} = require("@whiskeysockets/baileys");
const {
  applyMegaId
} = require("../lib/megaId");
const logger = require("../lib/logger");
const defaults = require("../defaults");
const {
  createConfig
} = require("./configFactory");
const {
  run: runConfigContext
} = require("../lib/configContext");
const {
  buildAllStores
} = require("./baileysStore");
const tokenStore = require("./tokenStore");
const activeSockets = require("./activeSockets");
const storagePaths = require("./storagePaths");
const {
  sendInteractive
} = require("../lib/interactiveControl");
const SESSION_DIR = storagePaths.SESSION_DIR;
const SESSIONS_DIR = storagePaths.SESSIONS_DIR;
const CONFIG_FILE = path.join(__dirname, "..", "data", "config.json");
const STARTUP_IMAGE = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
const BOT_CHANNEL = process.env.BOT_CHANNEL_URL ?? "https://whatsapp.com/channel/0029Vb9cYneISTkSKP09mU2C";
const BOT_GROUP = process.env.BOT_GROUP_URL || "";
const GROUP_INVITE = process.env.GROUP_INVITE_CODE || "";

if (!fs.existsSync(SESSION_DIR)) {
  fs.mkdirSync(SESSION_DIR, {
    recursive: true
  });
}
if (!fs.existsSync(SESSIONS_DIR)) {
  fs.mkdirSync(SESSIONS_DIR, {
    recursive: true
  });
}
const hasTTY = Boolean(process.stdin.isTTY && process.stdout.isTTY);
const rl = hasTTY ? readline.createInterface({
  input: process.stdin,
  output: process.stdout
}) : null;
const question = _0x161b44 => {
  if (!rl || rl.closed) {
    return Promise.resolve("");
  }
  return new Promise(_0x32a33a => rl.question(_0x161b44, _0x32a33a));
};
const cleanPhone = _0x178c82 => String(_0x178c82 || "").replace(/[^0-9]/g, "").trim();
function isCredsComplete(_0x5423d4) {
  return Boolean(_0x5423d4 && _0x5423d4.me && _0x5423d4.me.id && _0x5423d4.registered === true);
}
function isCredsUsable(_0x1e58b5) {
  return Boolean(_0x1e58b5 && _0x1e58b5.me && _0x1e58b5.me.id);
}
async function readAndHealCreds(_0x1ae11b, {
  maxWaitMs = 15000
} = {}) {
  const _0x4e3699 = Date.now();
  let _0xbbcd22 = null;
  while (Date.now() - _0x4e3699 < maxWaitMs) {
    if (fs.existsSync(_0x1ae11b)) {
      try {
        _0xbbcd22 = JSON.parse(fs.readFileSync(_0x1ae11b, "utf8"));
      } catch (_0x554552) {
        _0xbbcd22 = null;
      }
    }
    if (isCredsComplete(_0xbbcd22)) {
      return _0xbbcd22;
    }
    if (isCredsUsable(_0xbbcd22) && Date.now() - _0x4e3699 > 4000) {
      _0xbbcd22.registered = true;
      try {
        fs.writeFileSync(_0x1ae11b, JSON.stringify(_0xbbcd22, null, 2));
      } catch (_0x3cd439) {}
      return _0xbbcd22;
    }
    await delay(400);
  }
  if (isCredsUsable(_0xbbcd22)) {
    _0xbbcd22.registered = true;
    try {
      fs.writeFileSync(_0x1ae11b, JSON.stringify(_0xbbcd22, null, 2));
    } catch (_0x13bb2f) {}
    return _0xbbcd22;
  }
  return null;
}
const hasExistingSession = () => {
  try {
    const _0x271048 = fs.readdirSync(SESSION_DIR);
    if (!_0x271048.includes("creds.json")) {
      return false;
    }
    const _0x1e9724 = _0x271048.filter(_0x4276ed => _0x4276ed.startsWith("app-state-sync-key-") || _0x4276ed.startsWith("app-state-sync-version-") || _0x4276ed.startsWith("sender-key-") || _0x4276ed.startsWith("session-") || _0x4276ed.startsWith("pre-key-"));
    return _0x1e9724.length >= 2;
  } catch {
    return false;
  }
};
const loadSessionFromId = async _0x5f0253 => {
  if (!_0x5f0253.startsWith("VANGUARD-MD;;;")) {
    throw new Error("Invalid format");
  }
  const _0x2b21be = _0x5f0253.replace("VANGUARD-MD;;;", "");
  if (!_0x2b21be || _0x2b21be.length < 100) {
    throw new Error("Session data too short");
  }
  const _0x45f63b = Buffer.from(_0x2b21be, "base64");
  const _0x1b5309 = JSON.parse(_0x45f63b.toString("utf8"));
  if (!_0x1b5309 || !_0x1b5309.me || !_0x1b5309.me.id) {
    throw new Error("Invalid creds.json structure");
  }
  fs.rmSync(SESSION_DIR, {
    recursive: true,
    force: true
  });
  fs.mkdirSync(SESSION_DIR, {
    recursive: true
  });
  fs.writeFileSync(path.join(SESSION_DIR, "creds.json"), _0x45f63b);
};
const getEnvPhone = () => cleanPhone(process.env.PHONE_NUMBER || process.env.PHONE || "");
const resolvePhone = async (_0x4b2c7e = "") => {
  const _0x1eadb1 = cleanPhone(_0x4b2c7e);
  if (_0x1eadb1) {
    return _0x1eadb1;
  }
  const _0x173cd1 = getEnvPhone();
  if (_0x173cd1) {
    return _0x173cd1;
  }
  if (rl && !rl.closed) {
    console.log(chalk.white("\n  Enter WhatsApp number with country code"));
    console.log(chalk.gray("  Example: 256700000000\n"));
    const _0x3b2783 = await question(chalk.green("  ➤ Number: "));
    const _0x4102a7 = cleanPhone(_0x3b2783);
    if (!_0x4102a7 || _0x4102a7.length < 7) {
      console.error("Invalid number");
      return null;
    }
    return _0x4102a7;
  }
  console.error("No PHONE_NUMBER configured");
  return null;
};
async function fetchPairSiteSession(phone, onCode, authState, saveCreds) {
  const number = cleanPhone(phone);
  if (number.length < 9) throw new Error("Invalid phone number");
  const { version } = await fetchLatestBaileysVersion();
  const pairingSock = makeWASocket({
    version,
    logger: pino({ level: "fatal" }),
    printQRInTerminal: false,
    browser: Browsers.android("14"),
    auth: {
      creds: authState.creds,
      keys: makeCacheableSignalKeyStore(authState.keys, pino({ level: "fatal" }))
    },
    markOnlineOnConnect: false,
    syncFullHistory: false,
    connectTimeoutMs: 60000,
    defaultQueryTimeoutMs: 60000,
    keepAliveIntervalMs: 10000
  });
  let codeRequested = false;
  let pairingError = null;
  pairingSock.ev.on("creds.update", saveCreds);
  pairingSock.ev.on("connection.update", async update => {
    if (!codeRequested && (update.connection === "connecting" || update.qr)) {
      codeRequested = true;
      try {
        await delay(1500);
        if (!pairingSock.authState?.creds?.registered) {
          const code = await pairingSock.requestPairingCode(number);
          if (onCode) onCode(code);
        }
      } catch (error) {
        pairingError = error;
      }
    }
    if (update.connection === "close" && !pairingSock.authState?.creds?.registered) {
      pairingError = update.lastDisconnect?.error || new Error("WhatsApp connection closed before pairing completed");
    }
  });
  try {
    const deadline = Date.now() + 180000;
    while (Date.now() < deadline) {
      const creds = pairingSock.authState?.creds;
      if (creds?.registered === true && creds?.me?.id) {
        await saveCreds();
        const saved = fs.readFileSync(path.join(SESSION_DIR, "creds.json"));
        return saved;
      }
      if (pairingError) throw new Error("Native WhatsApp pairing failed: " + (pairingError.message || "connection closed"));
      await delay(500);
    }
    throw new Error("Native WhatsApp pairing timed out");
  } finally {
    try { pairingSock.ws?.close(); } catch {}
    try { pairingSock.end(); } catch {}
    try { pairingSock.ev.removeAllListeners(); } catch {}
  }
}
const autoJoinCommunity = async (_0x5549ba, _0x4117aa) => {
  if (!BOT_CHANNEL && !GROUP_INVITE) {
    return;
  }
  const _0x574954 = path.join(_0x4117aa, ".joined");
  if (fs.existsSync(_0x574954)) {
    return;
  }
  await delay(8000);
  try {
    const _0x2063a6 = await _0x5549ba.getNewsletterInfo(BOT_CHANNEL);
    if (_0x2063a6?.id) {
      await _0x5549ba.newsletterFollow(_0x2063a6.id);
    }
  } catch (_0x4bbf59) {}
  await delay(3000);
  try {
    await _0x5549ba.groupAcceptInvite(GROUP_INVITE);
  } catch (_0x3a2c1f) {}
  try {
    fs.mkdirSync(_0x4117aa, {
      recursive: true
    });
    fs.writeFileSync(_0x574954, new Date().toISOString());
  } catch (_0x8ce187) {}
};
let masterKeepAlive = null;
let currentMasterSock = null;
let replacingSession = false;
function beginReplace() {
  replacingSession = true;
}
function endReplace() {
  replacingSession = false;
}
function startKeepAlive() {
  if (masterKeepAlive) {
    return;
  }
  masterKeepAlive = setInterval(() => {}, 1000);
}
function stopKeepAlive() {
  if (masterKeepAlive) {
    clearInterval(masterKeepAlive);
    masterKeepAlive = null;
  }
}
async function startVanguard(_0x4fd6cd = null, _0x365737, _0x124fe9, _0x40241e = null) {
  try {
    if (currentMasterSock) {
      try {
        currentMasterSock.end();
      } catch (_0x3c5433) {}
      currentMasterSock = null;
    }
    let {
      state: _0x30e126,
      saveCreds: _0x205640
    } = await useMultiFileAuthState(SESSION_DIR);
    const _0x4b666a = _0x30e126.creds?.me?.id ? _0x30e126.creds.me.id.split(":")[0].split("@")[0] : null;
    if (_0x4b666a) {
      _0x365737.ownerNumber = _0x4b666a;
      _0x365737.ownerJid = _0x30e126.creds.me.id;
    }
    if (!_0x30e126.creds.registered) {
      const _0x74ed33 = await resolvePhone(_0x4fd6cd);
      if (!_0x74ed33) {
        console.error("⚠️ Cannot pair master: no valid phone number available.");
        return null;
      }
      console.log(chalk.cyan("\n🔒 Requesting For Pair Code ..."));
      const _0xac660f = await fetchPairSiteSession(_0x74ed33, _0x130847 => {
        console.log(chalk.bgBlack.yellow.bold("  🔑  PAIRING CODE: ") + " " + chalk.bgBlack.green.bold(_0x130847));
        console.log(chalk.yellow("\n  👉 WhatsApp → Linked Devices → Link with phone number\n"));
      }, _0x30e126, _0x205640);
      fs.writeFileSync(path.join(SESSION_DIR, "creds.json"), _0xac660f);
      const _0x2d81e6 = await useMultiFileAuthState(SESSION_DIR);
      _0x30e126 = _0x2d81e6.state;
      _0x205640 = _0x2d81e6.saveCreds;
    }
    const {
      version: _0x3ceb4e
    } = await fetchLatestBaileysVersion();
    const _0x2ff6b0 = new NodeCache();
    const _0x2bc458 = makeWASocket({
      version: _0x3ceb4e,
      logger: pino({
        level: "fatal"
      }),
      printQRInTerminal: false,
      browser: Browsers.android("14"),
      auth: {
        creds: _0x30e126.creds,
        keys: makeCacheableSignalKeyStore(_0x30e126.keys, pino({
          level: "fatal"
        }))
      },
      markOnlineOnConnect: false,
      generateHighQualityLinkPreview: true,
      syncFullHistory: false,
      getMessage: async _0x242161 => undefined,
      msgRetryCounterCache: _0x2ff6b0,
      defaultQueryTimeoutMs: 60000,
      connectTimeoutMs: 60000,
      keepAliveIntervalMs: 10000
    });
    applyMegaId(_0x2bc458);
    currentMasterSock = _0x2bc458;
    activeSockets.register("master", _0x2bc458, "master", SESSION_DIR);
    const _0x2668ed = {
      paired: false,
      reconnectAttempts: 0,
      maxReconnects: 5
    };
    _0x2bc458.ev.on("creds.update", _0x205640);
    _0x2bc458.ev.on("connection.update", async _0x9c065f => {
      const {
        connection: _0x4fb5cc,
        lastDisconnect: _0x47f651
      } = _0x9c065f;
      if (_0x4fb5cc === "open") {
        _0x2668ed.paired = true;
        console.log(chalk.green("✅ Socket connected"));
        const _0x154a42 = path.join(SESSION_DIR, "creds.json");
        const _0x1506d0 = await readAndHealCreds(_0x154a42, {
          maxWaitMs: 20000
        });
        if (!_0x1506d0) {
          console.error(chalk.red("❌ Creds never became usable. Please retry pairing."));
          return;
        }
        if (!_0x365737.ownerNumber && _0x1506d0.me?.id) {
          _0x365737.ownerNumber = _0x1506d0.me.id.split(":")[0].split("@")[0];
          _0x365737.ownerJid = _0x1506d0.me.id;
        }
        if (rl && !rl.closed) {
          rl.close();
        }
        stopKeepAlive();
        console.log(chalk.green("✅ Connected master"));
        try {
          await buildAllStores(_0x2bc458, SESSION_DIR);
        } catch (_0x49dd10) {}
        try {
          const _0x14f73f = _0x365737.ownerJid || (_0x365737.ownerNumber ? _0x365737.ownerNumber + "@s.whatsapp.net" : null);
          if (_0x14f73f && _0x2bc458.signalRepository?.lidMapping?.getLIDForPN) {
            const _0x30616e = await _0x2bc458.signalRepository.lidMapping.getLIDForPN(_0x14f73f);
            if (_0x30616e) {
              _0x365737.ownerLid = _0x30616e;
            }
          }
        } catch (_0x40bcc5) {}
        try {
          const {
            updateGroupCache: _0x5e2c29,
            sleep: _0x360c6b
          } = require("../lib/utils");
          const _0x34c944 = await _0x2bc458.groupFetchAllParticipating();
          for (const [_0x4cc9ea, _0x14bbfb] of Object.entries(_0x34c944)) {
            try {
              const _0x43190c = _0x2bc458.user?.id || "";
              const _0x4215de = _0x43190c.split(":")[0].split("@")[0];
              const _0x5c97ab = _0x4215de + "@s.whatsapp.net";
              const _0x28c7c6 = _0x14bbfb.participants?.some(_0x1352d1 => (_0x1352d1.id === _0x5c97ab || _0x1352d1.id.split(":")[0].split("@")[0] === _0x4215de) && (_0x1352d1.admin === "admin" || _0x1352d1.admin === "superadmin"));
              if (_0x28c7c6) {
                _0x5e2c29(_0x4cc9ea, _0x14bbfb);
              }
            } catch (_0x16f762) {}
            await _0x360c6b(1000);
          }
        } catch (_0x46bced) {}
        let _0xc622a7 = null;
        try {
          const _0x14338c = (_0x2bc458.user?.id || "").split(":")[0].split("@")[0] || null;
          _0xc622a7 = tokenStore.ensureTokenForBot("master", _0x14338c);
          if (_0xc622a7) {
            tokenStore.setStatus(_0xc622a7, "LIVE");
          }
        } catch (_0x472f62) {
          console.error("Master token registration error:", _0x472f62.message);
        }
        await delay(1000);
        try {
          const _0x467d30 = (_0x365737.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
          const _0x1c6d7f = _0x365737.ownerNumber || defaults.ownerNumber || "Not set";
          const _0x2ea52a = _0x365737.botName || defaults.botName || "DIFASI BOT";
          const _0x33716e = (_0x365737.mode || defaults.mode || "public").toUpperCase();
          const _0x1ec3c3 = _0x365737.prefix || defaults.prefix || ".";
          const _0x1c8169 = _0x1ec3c3 === "" || _0x1ec3c3 === "none" ? "[none]" : "[" + _0x1ec3c3 + "]";
          const _0x5d0a89 = Object.keys(_0x124fe9).length;
          const _0x16dde3 = new Date().toLocaleString("en-GB", {
            timeZone: _0x365737.defaultTimezone || defaults.defaultTimezone || "Africa/Nairobi",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit",
            hour12: true
          });
          const _0x5bdf07 = "" + ("        🔸 " + _0x2ea52a + "  🔹\n") + "╚═══━───━━━─═══╝\n╔═══━───━━━─═══╗\n" + (" 》Owner : " + _0x1c6d7f + "\n") + " 》BotID : master\n" + (" 》Mode : " + _0x33716e + "\n") + (" 》Prefix : " + _0x1c8169 + "\n") + (" 》Commands : " + _0x5d0a89 + "\n") + (" 》Time : " + _0x16dde3 + "\n") + (" ■Link: " + (process.env.TELEGRAM_URL || "https://linksharing.samsungcloud.com/k1KCB3C4EM8P")) + "\n╚═══━───━━━─═══╝";
          const _0x5496ae = tokenStore.getPublicUrl();
          if (_0xc622a7) {
            try {
              await sendInteractive({
                sock: _0x2bc458,
                jid: _0x467d30
              }, {
                text: _0x5bdf07,
                footer: "Dashboard: " + _0x5496ae,
                buttons: [{
                  type: "copy",
                  text: "📋 Copy Token",
                  copy: _0xc622a7
                }, {
                  type: "url",
                  text: "🌐 Open Dashboard",
                  url: _0x5496ae
                }]
              });
            } catch (_0x5aae39) {
              console.error("Master startup buttons failed:", _0x5aae39.message);
              await _0x2bc458.sendMessage(_0x467d30, {
                text: _0x5bdf07
              });
            }
          } else {
            await _0x2bc458.sendMessage(_0x467d30, {
              text: _0x5bdf07
            });
          }
        } catch (_0x14f1f2) {}
        const {
          startCleanupScheduler: _0x2d95dc
        } = require("../lib/messageStore");
        _0x2d95dc();
        try {
          const {
            startAutoBio: _0x309cb1
          } = require("../commands/autobio");
          if (_0x365737.autoBio ?? defaults.autoBio ?? false) {
            _0x309cb1(_0x2bc458);
          }
        } catch (_0x8ed0ce) {}
        autoJoinCommunity(_0x2bc458, SESSION_DIR).catch(() => {});
        const {
          followChannel: _0x2bb0a9
        } = require("../lib/followChannel");
        await _0x2bb0a9(_0x2bc458).catch(() => {});
        global.__activeBaseDir = SESSION_DIR;
        const _0x1511b8 = require("../main");
        await runConfigContext({
          config: _0x365737,
          defaults: defaults,
          baseDir: SESSION_DIR,
          botName: "master",
          isMaster: true,
          manager: _0x40241e
        }, async () => {
          await _0x1511b8(_0x2bc458, _0x124fe9, {
            config: _0x365737,
            defaults: defaults,
            baseDir: SESSION_DIR,
            botName: "master",
            isMaster: true,
            manager: _0x40241e
          });
        });
      }
      if (_0x4fb5cc === "close") {
        activeSockets.unregister("master");
        if (replacingSession) {
          console.log("🔁 Master: replace in progress, skipping reconnect");
          return;
        }
        const _0x38b569 = _0x47f651?.error?.output?.statusCode;
        if (_0x38b569 === DisconnectReason.loggedOut) {
          try {
            const _0x5b8336 = tokenStore.listTokens();
            const _0x428748 = _0x5b8336.find(_0x37b0f6 => _0x37b0f6.botId === "master");
            if (_0x428748) {
              tokenStore.setStatus(_0x428748.token, "LOGGEDOUT");
            }
          } catch (_0x38a547) {}
          try {
            fs.rmSync(SESSION_DIR, {
              recursive: true,
              force: true
            });
          } catch (_0x174935) {}
          try {
            if (fs.existsSync(CONFIG_FILE)) {
              fs.unlinkSync(CONFIG_FILE);
            }
          } catch (_0x430710) {}
          console.log(chalk.red.bold("⚠️ Master Bot Logged Out Please Re-Authenticate ⚠️"));
          let _0x1d8111 = false;
          try {
            const _0x2487df = fs.readdirSync(SESSIONS_DIR, {
              withFileTypes: true
            }).filter(_0x11ac27 => _0x11ac27.isDirectory());
            _0x1d8111 = _0x2487df.length > 0;
          } catch (_0x32f7bf) {}
          if (_0x40241e && typeof _0x40241e.listBots === "function") {
            _0x1d8111 = _0x1d8111 || _0x40241e.listBots().length > 0;
          }
          if (!_0x1d8111) {
            startKeepAlive();
          }
          return;
        }
        if (_0x2668ed.paired) {
          console.log(chalk.yellow("🔄 Disconnected. Reconnecting..."));
          await delay(5000);
          startVanguard(_0x4fd6cd, _0x365737, _0x124fe9, _0x40241e);
          return;
        }
        if (_0x2668ed.reconnectAttempts < _0x2668ed.maxReconnects) {
          _0x2668ed.reconnectAttempts++;
          console.log(chalk.yellow("🔄 Socket dropped during pairing. Reconnecting (Attempt " + _0x2668ed.reconnectAttempts + "/" + _0x2668ed.maxReconnects + ")..."));
          await delay(5000);
          startVanguard(_0x4fd6cd, _0x365737, _0x124fe9, _0x40241e);
        } else {
          console.log(chalk.red("\n❌ Max pairing retries reached. WhatsApp rejected the connection."));
          console.log(chalk.gray("   This usually happens if the session folder is stale."));
          console.log(chalk.gray("   Please delete the \"session\" folder and restart the bot.\n"));
          startKeepAlive();
        }
      }
    });
    _0x2bc458.ev.on("call", async _0x34a375 => {
      try {
        const {
          handleCall: _0x3b3bee
        } = require("../lib/anticallhelper");
        const _0x551947 = (_0x365737.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
        for (const _0x132752 of _0x34a375) {
          await _0x3b3bee(_0x2bc458, _0x132752, _0x551947);
        }
      } catch (_0xf680cc) {}
    });
    return _0x2bc458;
  } catch (_0x329ff7) {
    console.error("❌ Start error:", _0x329ff7.message);
    await delay(5000);
    startVanguard(_0x4fd6cd, _0x365737, _0x124fe9, _0x40241e);
  }
}
async function pairMasterFlow(_0x21ca36, _0x110b13) {
  const _0xca76ca = (process.env.SESSION_ID || "").trim();
  const _0x52b50b = getEnvPhone();
  if (_0xca76ca.startsWith("VANGUARD-MD;;;")) {
    const _0x151b02 = createConfig(SESSION_DIR, {});
    return await runConfigContext({
      config: _0x151b02,
      defaults: defaults,
      baseDir: SESSION_DIR,
      botName: "master",
      isMaster: true,
      manager: _0x110b13
    }, async () => {
      await loadSessionFromId(_0xca76ca);
      return await startVanguard(null, _0x151b02, _0x21ca36, _0x110b13);
    });
  }
  if (_0x52b50b) {
    const _0x388591 = createConfig(SESSION_DIR, {});
    return await runConfigContext({
      config: _0x388591,
      defaults: defaults,
      baseDir: SESSION_DIR,
      botName: "master",
      isMaster: true,
      manager: _0x110b13
    }, async () => {
      return await startVanguard(_0x52b50b, _0x388591, _0x21ca36, _0x110b13);
    });
  }
  if (!rl || rl.closed) {
    console.log(chalk.yellow("ℹ️ Interactive input unavailable — skipping master pairing. Sub-bots continue running."));
    return null;
  }
  console.log(chalk.cyan("\n🌐 Choose How to Connect 🌐"));
  console.log(chalk.white("1. Phone Number "));
  console.log(chalk.white("2. SESSION_ID"));
  const _0x4d35ab = (await question(chalk.green("  ➤ 1 or 2: "))).trim();
  if (_0x4d35ab === "2") {
    console.log(chalk.white("Paste SESSION_ID:"));
    const _0x5880a1 = (await question(chalk.green("  ➤ Session ID: "))).trim();
    if (!_0x5880a1.startsWith("VANGUARD-MD;;;")) {
      console.error("Invalid SESSION_ID format.");
      return null;
    }
    const _0x270737 = createConfig(SESSION_DIR, {});
    return await runConfigContext({
      config: _0x270737,
      defaults: defaults,
      baseDir: SESSION_DIR,
      botName: "master",
      isMaster: true,
      manager: _0x110b13
    }, async () => {
      await loadSessionFromId(_0x5880a1);
      return await startVanguard(null, _0x270737, _0x21ca36, _0x110b13);
    });
  }
  const _0x45dabd = await resolvePhone("");
  if (!_0x45dabd) {
    return null;
  }
  const _0xdfb982 = createConfig(SESSION_DIR, {});
  return await runConfigContext({
    config: _0xdfb982,
    defaults: defaults,
    baseDir: SESSION_DIR,
    botName: "master",
    isMaster: true,
    manager: _0x110b13
  }, async () => {
    return await startVanguard(_0x45dabd, _0xdfb982, _0x21ca36, _0x110b13);
  });
}
async function startMasterSession(_0xde207f, _0x33bee5 = null) {
  const _0x20acbd = (process.env.SESSION_ID || "").trim();
  const _0x1d8e53 = getEnvPhone();
  if (hasExistingSession() || _0x20acbd.startsWith("VANGUARD-MD;;;") || _0x1d8e53) {
    const _0x431646 = createConfig(SESSION_DIR, {});
    return await runConfigContext({
      config: _0x431646,
      defaults: defaults,
      baseDir: SESSION_DIR,
      botName: "master",
      isMaster: true,
      manager: _0x33bee5
    }, async () => {
      if (_0x20acbd && _0x20acbd.startsWith("VANGUARD-MD;;;") && !hasExistingSession()) {
        await loadSessionFromId(_0x20acbd);
      }
      const _0x316860 = _0x1d8e53 || "";
      if (hasExistingSession() || _0x20acbd.startsWith("VANGUARD-MD;;;")) {
        return await startVanguard(_0x316860 || null, _0x431646, _0xde207f, _0x33bee5);
      } else if (_0x316860) {
        return await startVanguard(_0x316860, _0x431646, _0xde207f, _0x33bee5);
      }
      return null;
    });
  }
  const _0xa14eda = fs.existsSync(SESSIONS_DIR) ? fs.readdirSync(SESSIONS_DIR, {
    withFileTypes: true
  }).filter(_0x89d610 => _0x89d610.isDirectory()) : [];
  if (_0xa14eda.length > 0) {
    console.log(chalk.cyan("\n🔹 Sub-Bots Are Already Active But Master Missing 🔹"));
    if (!rl || rl.closed) {
      console.log(chalk.yellow("ℹ️ No interactive input. Continuing with sub-bots only."));
      console.log(chalk.gray("   Pair master from the dashboard when ready."));
      startKeepAlive();
      return null;
    }
    console.log(chalk.yellow("⚠️ Continue Or Pair Master ❓"));
    console.log(chalk.white("1. Pair master"));
    console.log(chalk.white("2. Continue"));
    const _0x334355 = question(chalk.green("  ➤ 1 or 2: "));
    const _0x49768c = new Promise(_0x9ca997 => setTimeout(() => _0x9ca997(null), 20000));
    const _0x82a7a3 = await Promise.race([_0x334355, _0x49768c]);
    if (_0x82a7a3 === null) {
      console.log(chalk.gray("⏱️ No input within 20s — continuing with sub-bots only."));
      startKeepAlive();
      return null;
    }
    const _0x5d008a = _0x82a7a3.trim();
    if (_0x5d008a === "2") {
      startKeepAlive();
      return null;
    }
    if (_0x5d008a !== "1") {
      console.log("Invalid choice, continuing with sub-bots.");
      startKeepAlive();
      return null;
    }
    return await pairMasterFlow(_0xde207f, _0x33bee5);
  }
  if (!rl || rl.closed) {
    console.log(chalk.yellow("ℹ️ No master session, no env credentials, no sub-bots."));
    console.log(chalk.gray("   Dashboard pairing still available at /finish when ready."));
    startKeepAlive();
    return null;
  }
  return await pairMasterFlow(_0xde207f, _0x33bee5);
}
async function restartMasterAfterPair(_0x208b90, _0x59d6dc = null) {
  if (!fs.existsSync(SESSION_DIR)) {
    throw new Error("No master session directory to restart from");
  }
  const _0x395124 = path.join(SESSION_DIR, "creds.json");
  if (!fs.existsSync(_0x395124)) {
    throw new Error("No master creds.json found — pairing did not complete");
  }
  const _0x73e0b5 = createConfig(SESSION_DIR, {});
  return await runConfigContext({
    config: _0x73e0b5,
    defaults: defaults,
    baseDir: SESSION_DIR,
    botName: "master",
    isMaster: true,
    manager: _0x59d6dc
  }, async () => {
    return await startVanguard(null, _0x73e0b5, _0x208b90, _0x59d6dc);
  });
}
module.exports = {
  startMasterSession: startMasterSession,
  restartMasterAfterPair: restartMasterAfterPair,
  beginReplace: beginReplace,
  endReplace: endReplace
};