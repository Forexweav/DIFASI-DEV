const fs = require("fs");
const path = require("path");
const chokidar = require("chokidar");
const pino = require("pino");
const NodeCache = require("node-cache");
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
const {
  sendInteractive
} = require("../lib/interactiveControl");
const STARTUP_IMAGE = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
const BOT_CHANNEL = process.env.BOT_CHANNEL_URL ?? "https://whatsapp.com/channel/0029Vb9cYneISTkSKP09mU2C";
const BOT_GROUP = process.env.BOT_GROUP_URL || "";
const GROUP_INVITE = process.env.GROUP_INVITE_CODE || "";
const PAIR_SITE = (process.env.PAIR_SITE_URL || "https://vanguardmdpair.onrender.com").replace(/\/$/, "");
async function fetchPairSiteSession(_0x5e9770, _0x573696) {
  const _0x1a2cc4 = String(_0x5e9770).replace(/[^0-9]/g, "");
  if (_0x1a2cc4.length < 9) {
    throw new Error("Invalid phone number");
  }
  const _0xe6d52a = await fetch(PAIR_SITE + "/generate-max", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      phone: _0x1a2cc4
    })
  }).then(_0x2e4576 => _0x2e4576.json()).catch(_0x2a4de8 => {
    throw new Error("Pair site offline: " + _0x2a4de8.message);
  });
  if (!_0xe6d52a.success || !_0xe6d52a.sessionId) {
    throw new Error("Pair site refused session: " + (_0xe6d52a.error || "Unknown"));
  }
  const _0x32a88b = _0xe6d52a.sessionId;
  const _0x9877d9 = Date.now();
  let _0x413c64 = false;
  while (Date.now() - _0x9877d9 < 180000) {
    if (!_0x413c64) {
      const _0x1ef8cd = await fetch(PAIR_SITE + "/getcode/" + _0x32a88b).then(_0x523eb8 => _0x523eb8.json()).catch(() => ({}));
      if (_0x1ef8cd.code) {
        _0x413c64 = true;
        if (_0x573696) {
          _0x573696(_0x1ef8cd.code);
        }
      } else if (_0x1ef8cd.status === "already_paired") {
        _0x413c64 = true;
      }
    }
    const _0x489b44 = await fetch(PAIR_SITE + "/getcreds/" + _0x32a88b).then(_0x20cde0 => _0x20cde0.json()).catch(() => ({}));
    if (_0x489b44.success && _0x489b44.creds) {
      const _0x4e3173 = Buffer.from(_0x489b44.creds, "base64");
      const _0x1da8de = JSON.parse(_0x4e3173.toString("utf8"));
      if (!_0x1da8de?.me?.id) {
        throw new Error("Creds missing me.id");
      }
      return _0x4e3173;
    }
    if (_0x489b44.error === "Session not found") {
      throw new Error("Pair site session lost");
    }
    await delay(2500);
  }
  throw new Error("Pair site timeout");
}
class BotManager {
  constructor({
    commands: _0x4d9096
  }) {
    this.commands = _0x4d9096;
    this.sessionsDir = path.join(__dirname, "..", "sessions");
    if (!fs.existsSync(this.sessionsDir)) {
      fs.mkdirSync(this.sessionsDir, {
        recursive: true
      });
    }
    this.bots = new Map();
    this.watcher = null;
    this.keepAlive = null;
    this._starting = new Set();
  }
  startKeepAlive() {
    if (this.keepAlive) {
      return;
    }
    this.keepAlive = setInterval(() => {}, 1000);
  }
  stopKeepAlive() {
    if (this.keepAlive) {
      clearInterval(this.keepAlive);
      this.keepAlive = null;
    }
  }
  getModeFilePath() {
    return path.join(__dirname, "..", "session", "multisesmode.json");
  }
  getMode() {
    try {
      const _0x9b9106 = fs.readFileSync(this.getModeFilePath(), "utf8");
      const _0x572d64 = JSON.parse(_0x9b9106);
      if (_0x572d64.mode === "open") {
        return "open";
      } else {
        return "self";
      }
    } catch {
      return "self";
    }
  }
  setMode(_0x36cff3) {
    const _0x218ea0 = this.getModeFilePath();
    fs.mkdirSync(path.dirname(_0x218ea0), {
      recursive: true
    });
    fs.writeFileSync(_0x218ea0, JSON.stringify({
      mode: _0x36cff3
    }));
    return true;
  }
  async loadExistingBots() {
    if (!fs.existsSync(this.sessionsDir)) {
      return;
    }
    const _0x245130 = fs.readdirSync(this.sessionsDir, {
      withFileTypes: true
    }).filter(_0x1d337f => _0x1d337f.isDirectory());
    for (const _0x2fa44b of _0x245130) {
      const _0x368eb0 = _0x2fa44b.name;
      const _0x5f1561 = path.join(this.sessionsDir, _0x368eb0);
      const _0x5c889d = path.join(_0x5f1561, "creds.json");
      if (fs.existsSync(_0x5c889d)) {
        if (this.bots.has(_0x368eb0)) {
          continue;
        }
        await this._startBot(_0x368eb0, _0x5f1561, _0x5c889d);
      }
    }
  }
  startWatcher() {
    this.watcher = chokidar.watch(this.sessionsDir, {
      ignored: /(^|[\/\\])\../,
      persistent: true,
      depth: 2,
      ignoreInitial: true,
      awaitWriteFinish: {
        stabilityThreshold: 2000,
        pollInterval: 100
      }
    });
    this.watcher.on("addDir", _0x2dcc20 => this._onDirAdded(_0x2dcc20)).on("unlinkDir", _0x1d84c7 => this._onDirRemoved(_0x1d84c7)).on("add", _0x22d73e => {
      if (path.basename(_0x22d73e) === "creds.json") {
        this._onCredsAdded(_0x22d73e);
      }
    }).on("unlink", _0x5af476 => {
      if (path.basename(_0x5af476) === "creds.json") {
        this._onCredsRemoved(_0x5af476);
      }
    });
  }
  async _onDirAdded(_0x3aa152) {
    const _0x40a60a = path.basename(_0x3aa152);
    if (_0x3aa152 === this.sessionsDir || this.bots.has(_0x40a60a)) {
      return;
    }
    const _0x2f0421 = path.join(_0x3aa152, "creds.json");
    if (fs.existsSync(_0x2f0421)) {
      await this._startBot(_0x40a60a, _0x3aa152, _0x2f0421);
    }
  }
  async _onDirRemoved(_0x5efa6f) {
    const _0x1fde36 = path.basename(_0x5efa6f);
    if (this.bots.has(_0x1fde36)) {
      await this.stopBot(_0x1fde36);
    }
  }
  async _onCredsAdded(_0x521f29) {
    const _0x494ef5 = path.dirname(_0x521f29);
    const _0x2cfdb1 = path.basename(_0x494ef5);
    await delay(500);
    await this._startBot(_0x2cfdb1, _0x494ef5, _0x521f29);
  }
  async _onCredsRemoved(_0x4a76aa) {
    const _0x559c4a = path.basename(path.dirname(_0x4a76aa));
    if (this.bots.has(_0x559c4a)) {
      await this.stopBot(_0x559c4a);
    }
  }
  createSession(_0x56ec41, _0x102f33) {
    const _0x18fb03 = path.join(this.sessionsDir, _0x56ec41);
    if (fs.existsSync(_0x18fb03)) {
      throw new Error("Bot already exists");
    }
    fs.mkdirSync(_0x18fb03, {
      recursive: true
    });
    fs.writeFileSync(path.join(_0x18fb03, "creds.json"), JSON.stringify(_0x102f33, null, 2));
    return {
      name: _0x56ec41,
      dir: _0x18fb03
    };
  }
  async pairViaSite(_0x2e43d4, _0x45e96c, _0x47dd2d) {
    const _0x10fdaa = await fetchPairSiteSession(_0x45e96c, _0x47dd2d);
    const _0x40c0f0 = path.join(this.sessionsDir, _0x2e43d4);
    fs.mkdirSync(_0x40c0f0, {
      recursive: true
    });
    fs.writeFileSync(path.join(_0x40c0f0, "creds.json"), _0x10fdaa);
    return true;
  }
  listBots() {
    return Array.from(this.bots.keys());
  }
  getBotByOwner(_0x341385) {
    for (const [_0x4b26bf, _0x2e8f7c] of this.bots) {
      if (_0x2e8f7c.config.ownerNumber === _0x341385) {
        return {
          botId: _0x4b26bf,
          ..._0x2e8f7c
        };
      }
    }
    return null;
  }
  async startExistingBot(_0x415ebb) {
    const _0x506446 = path.join(this.sessionsDir, _0x415ebb);
    const _0x1942ea = path.join(_0x506446, "creds.json");
    if (!fs.existsSync(_0x1942ea)) {
      throw new Error("Session not found");
    }
    await this._startBot(_0x415ebb, _0x506446, _0x1942ea);
  }
  async stopBot(_0x3ca006) {
    const _0x57da95 = this.bots.get(_0x3ca006);
    this.bots.delete(_0x3ca006);
    activeSockets.unregister(_0x3ca006);
    if (!_0x57da95) {
      return;
    }
    try {
      if (_0x57da95.sock && typeof _0x57da95.sock.end === "function") {
        await _0x57da95.sock.end();
      }
    } catch (_0x5c224f) {}
  }
  async logoutBot(_0x2796ca) {
    const _0x4b17f5 = this.bots.get(_0x2796ca);
    if (!_0x4b17f5) {
      return false;
    }
    try {
      await _0x4b17f5.sock.logout();
    } catch (_0x3640e0) {}
    await this.stopBot(_0x2796ca);
    const _0x221fcd = path.join(this.sessionsDir, _0x2796ca);
    if (fs.existsSync(_0x221fcd)) {
      fs.rmSync(_0x221fcd, {
        recursive: true,
        force: true
      });
    }
    return true;
  }
  async logoutAllBots() {
    for (const _0x39a16c of this.listBots()) {
      await this.logoutBot(_0x39a16c);
    }
    return true;
  }
  async deleteBot(_0xbfe97f) {
    const _0x16dbc9 = this.bots.get(_0xbfe97f);
    if (_0x16dbc9) {
      await this.stopBot(_0xbfe97f);
    }
    const _0x3d9433 = path.join(this.sessionsDir, _0xbfe97f);
    if (fs.existsSync(_0x3d9433)) {
      fs.rmSync(_0x3d9433, {
        recursive: true,
        force: true
      });
    }
    return true;
  }
  async deleteAllBots() {
    const _0xd332cd = fs.readdirSync(this.sessionsDir, {
      withFileTypes: true
    }).filter(_0x53f371 => _0x53f371.isDirectory()).map(_0x909900 => _0x909900.name);
    for (const _0x31595b of _0xd332cd) {
      await this.deleteBot(_0x31595b);
    }
    return true;
  }
  async getBotStorageUsage(_0x2526bd) {
    const _0x445714 = _0x2526bd ? path.join(this.sessionsDir, _0x2526bd) : this.sessionsDir;
    if (!fs.existsSync(_0x445714)) {
      return null;
    }
    let _0x1db715 = {
      bytes: 0,
      files: 0
    };
    const _0x36e7a0 = _0x46f159 => {
      for (const _0x17ec8f of fs.readdirSync(_0x46f159, {
        withFileTypes: true
      })) {
        const _0x5239e3 = path.join(_0x46f159, _0x17ec8f.name);
        if (_0x17ec8f.isDirectory()) {
          _0x36e7a0(_0x5239e3);
        } else if (_0x17ec8f.isFile()) {
          _0x1db715.bytes += fs.statSync(_0x5239e3).size;
          _0x1db715.files++;
        }
      }
    };
    _0x36e7a0(_0x445714);
    return {
      bytes: _0x1db715.bytes,
      files: _0x1db715.files,
      mb: (_0x1db715.bytes / 1024 / 1024).toFixed(2)
    };
  }
  async offloadBotMedia(_0x79d6ac) {
    const _0x633efc = path.join(this.sessionsDir, _0x79d6ac);
    if (!fs.existsSync(_0x633efc)) {
      return null;
    }
    const _0x21121e = path.join(_0x633efc, "src");
    if (!fs.existsSync(_0x21121e)) {
      return 0;
    }
    let _0x50d421 = 0;
    for (const _0xbade3a of fs.readdirSync(_0x21121e, {
      withFileTypes: true
    })) {
      if (_0xbade3a.name === "contacts.json" || _0xbade3a.name === "contacts.db") {
        continue;
      }
      const _0x165eb2 = path.join(_0x21121e, _0xbade3a.name);
      if (_0xbade3a.isDirectory()) {
        fs.rmSync(_0x165eb2, {
          recursive: true,
          force: true
        });
        _0x50d421++;
      } else {
        fs.unlinkSync(_0x165eb2);
        _0x50d421++;
      }
    }
    return _0x50d421;
  }
  async autoJoinCommunity(_0x579f0b, _0x5bf87f) {
    if (!BOT_CHANNEL && !GROUP_INVITE) {
      return;
    }
    const _0x527a62 = path.join(_0x5bf87f, ".joined");
    if (fs.existsSync(_0x527a62)) {
      return;
    }
    await delay(8000);
    try {
      const _0x12c886 = await _0x579f0b.getNewsletterInfo(BOT_CHANNEL);
      if (_0x12c886?.id) {
        await _0x579f0b.newsletterFollow(_0x12c886.id);
      }
    } catch (_0x39bf66) {}
    await delay(3000);
    try {
      await _0x579f0b.groupAcceptInvite(GROUP_INVITE);
    } catch (_0x137464) {}
    try {
      fs.mkdirSync(_0x5bf87f, {
        recursive: true
      });
      fs.writeFileSync(_0x527a62, new Date().toISOString());
    } catch (_0x1b5025) {}
  }
  async _startBot(_0x46ad5b, _0x365f06, _0x1921d6) {
    if (this._starting.has(_0x46ad5b)) {
      return;
    }
    if (this.bots.has(_0x46ad5b)) {
      return;
    }
    this._starting.add(_0x46ad5b);
    try {
      const _0x589fd9 = JSON.parse(fs.readFileSync(_0x1921d6, "utf8"));
      if (!_0x589fd9.me?.id) {
        return;
      }
      const _0x2e41bf = createConfig(_0x365f06, {});
      const _0x284446 = _0x589fd9.me.id.split(":")[0].split("@")[0];
      if (_0x284446) {
        _0x2e41bf.ownerNumber = _0x284446;
        _0x2e41bf.ownerJid = _0x589fd9.me.id;
      }
      const _0x57c65d = await this._createSocket(_0x365f06, _0x2e41bf);
      const _0x11cb28 = {
        name: _0x46ad5b,
        sock: _0x57c65d,
        config: _0x2e41bf,
        sessionDir: _0x365f06
      };
      this.bots.set(_0x46ad5b, _0x11cb28);
      this.stopKeepAlive();
      global.__activeBaseDir = _0x365f06;
      const _0x1f4a7f = require("../main");
      await runConfigContext({
        config: _0x2e41bf,
        defaults: defaults,
        baseDir: _0x365f06,
        botName: _0x46ad5b,
        isMaster: false,
        manager: null
      }, async () => {
        await _0x1f4a7f(_0x57c65d, this.commands, {
          config: _0x2e41bf,
          defaults: defaults,
          baseDir: _0x365f06,
          botName: _0x46ad5b,
          isMaster: false,
          manager: null
        });
      });
    } catch (_0x230596) {} finally {
      this._starting.delete(_0x46ad5b);
    }
  }
  async _createSocket(_0x9bea04, _0x97bb1e) {
    const {
      state: _0x5ad334,
      saveCreds: _0x15b5a9
    } = await useMultiFileAuthState(_0x9bea04);
    const {
      version: _0x5b2f0e
    } = await fetchLatestBaileysVersion();
    const _0x5345ca = new NodeCache();
    const _0x150447 = path.basename(_0x9bea04);
    const _0x497af6 = makeWASocket({
      version: _0x5b2f0e,
      logger: pino({
        level: "fatal"
      }),
      printQRInTerminal: false,
      browser: Browsers.android("14"),
      auth: {
        creds: _0x5ad334.creds,
        keys: makeCacheableSignalKeyStore(_0x5ad334.keys, pino({
          level: "fatal"
        }))
      },
      markOnlineOnConnect: _0x97bb1e.alwaysOnline ?? defaults.alwaysOnline,
      generateHighQualityLinkPreview: true,
      syncFullHistory: false,
      getMessage: async _0x557527 => undefined,
      msgRetryCounterCache: _0x5345ca,
      defaultQueryTimeoutMs: 60000,
      connectTimeoutMs: 60000,
      keepAliveIntervalMs: 10000
    });
    applyMegaId(_0x497af6);
    activeSockets.register(_0x150447, _0x497af6, "sub", _0x9bea04);
    _0x497af6.ev.on("creds.update", _0x15b5a9);
    _0x497af6.ev.on("creds.update", async () => {
      if (!_0x97bb1e.ownerNumber && _0x497af6.authState?.creds?.me?.id) {
        _0x97bb1e.ownerNumber = _0x497af6.authState.creds.me.id.split(":")[0].split("@")[0];
        _0x97bb1e.ownerJid = _0x497af6.authState.creds.me.id;
      }
    });
    _0x497af6.ev.on("connection.update", async _0x303786 => {
      const {
        connection: _0x505b11,
        lastDisconnect: _0x3d4840
      } = _0x303786;
      const _0x47cc80 = Boolean(_0x497af6.authState?.creds?.registered);
      if (_0x505b11 === "open") {
        if (!_0x47cc80) {
          console.log("⏳ " + _0x150447 + " connected, but waiting for credentials to register...");
          return;
        }
        console.log("✅ Connected " + _0x150447);
        try {
          await buildAllStores(_0x497af6, _0x9bea04);
        } catch (_0x4db62d) {}
        try {
          const _0x3d9e9b = _0x97bb1e.ownerJid || (_0x97bb1e.ownerNumber ? _0x97bb1e.ownerNumber + "@s.whatsapp.net" : null);
          if (_0x3d9e9b && _0x497af6.signalRepository?.lidMapping?.getLIDForPN) {
            const _0x4e6d05 = await _0x497af6.signalRepository.lidMapping.getLIDForPN(_0x3d9e9b);
            if (_0x4e6d05) {
              _0x97bb1e.ownerLid = _0x4e6d05;
            }
          }
        } catch (_0x297256) {}
        let _0x4dc637 = null;
        try {
          const _0x283ad0 = (_0x497af6.user?.id || "").split(":")[0].split("@")[0] || null;
          _0x4dc637 = tokenStore.ensureTokenForBot(_0x150447, _0x283ad0);
          if (_0x4dc637) {
            tokenStore.setStatus(_0x4dc637, "LIVE");
          }
        } catch (_0x33b8c0) {
          console.error("Token registration error:", _0x33b8c0.message);
        }
        await this._sendStartupMessage(_0x497af6, _0x9bea04, _0x97bb1e, _0x4dc637);
        this.autoJoinCommunity(_0x497af6, _0x9bea04).catch(() => {});
      }
      if (_0x505b11 === "close") {
        activeSockets.unregister(_0x150447);
        const _0x19f4a7 = _0x3d4840?.error?.output?.statusCode;
        if (_0x19f4a7 === DisconnectReason.loggedOut) {
          try {
            const _0x502d99 = tokenStore.listTokens();
            const _0x7340dd = _0x502d99.find(_0x283e3b => _0x283e3b.botId === _0x150447);
            if (_0x7340dd) {
              tokenStore.setStatus(_0x7340dd.token, "LOGGEDOUT");
            }
          } catch (_0x5b8c8d) {}
          await this.stopBot(_0x150447);
          const _0xaa216c = path.join(this.sessionsDir, _0x150447);
          if (fs.existsSync(_0xaa216c)) {
            fs.rmSync(_0xaa216c, {
              recursive: true,
              force: true
            });
          }
          console.log("⚠️ Sub-bot " + _0x150447 + " logged out. Session folder deleted.");
          if (this.bots.size === 0) {
            this.startKeepAlive();
          }
        } else {
          await this.stopBot(_0x150447);
          if (!_0x47cc80) {
            console.log("⚠️ Sub-bot " + _0x150447 + " dropped before finishing registration. Halting reconnect.");
            return;
          }
          await delay(5000);
          if (!this.bots.has(_0x150447)) {
            await this._startBot(_0x150447, _0x9bea04, path.join(_0x9bea04, "creds.json"));
          }
        }
      }
    });
    return _0x497af6;
  }
  async _sendStartupMessage(_0x5e05f1, _0x2b2dcc, _0x3cacfe, _0x2d5902) {
    try {
      const _0x5149e6 = _0x3cacfe.ownerNumber || _0x5e05f1.authState?.creds?.me?.id?.split(":")[0].split("@")[0];
      if (!_0x5149e6) {
        return;
      }
      const _0x2a9bba = _0x5149e6 + "@s.whatsapp.net";
      const _0x19971a = path.basename(_0x2b2dcc);
      const _0x3bc2d9 = _0x3cacfe.botName || defaults.botName || "DIFASI BOT";
      const _0x31ad38 = (_0x3cacfe.mode || defaults.mode || "public").toUpperCase();
      const _0x5c4449 = _0x3cacfe.prefix || defaults.prefix || ".";
      const _0x52b0a8 = _0x5c4449 === "" || _0x5c4449 === "none" ? "[none]" : "[" + _0x5c4449 + "]";
      const _0x363eb4 = Object.keys(this.commands).length;
      const _0x35daea = new Date().toLocaleString("en-GB", {
        timeZone: _0x3cacfe.defaultTimezone || defaults.defaultTimezone || "Africa/Nairobi",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
      });
      const _0x5e2d00 = tokenStore.getPublicUrl();
      const _0x80a16e = "" + ("        🔸 " + _0x3bc2d9 + "  🔹\n") + "╚═══━───━━━─═══╝\n╔═══━───━━━─═══╗\n" + (" 》Owner : " + _0x5149e6 + "\n") + (" 》BotID : " + _0x19971a + "\n") + (" 》Mode : " + _0x31ad38 + "\n") + (" 》Prefix : " + _0x52b0a8 + "\n") + (" 》Commands : " + _0x363eb4 + "\n") + (" 》Time : " + _0x35daea + "\n") + (process.env.TELEGRAM_URL ? " ■Tele: " + process.env.TELEGRAM_URL : " ■Channel: " + BOT_CHANNEL) + "\n╚═══━───━━━─═══╝";
      if (_0x2d5902) {
        try {
          await sendInteractive({
            sock: _0x5e05f1,
            jid: _0x2a9bba
          }, {
            text: _0x80a16e,
            footer: "Dashboard: " + _0x5e2d00,
            buttons: [{
              type: "copy",
              text: "📋 Copy Token",
              copy: _0x2d5902
            }, {
              type: "url",
              text: "🌐 Open Dashboard",
              url: _0x5e2d00
            }]
          });
        } catch (_0x4a00d9) {
          console.error("Sub-bot " + _0x19971a + " startup buttons failed:", _0x4a00d9.message);
          await _0x5e05f1.sendMessage(_0x2a9bba, {
            text: _0x80a16e
          });
        }
      } else {
        await _0x5e05f1.sendMessage(_0x2a9bba, {
          text: _0x80a16e
        });
      }
    } catch (_0x59c494) {}
  }
}
module.exports = BotManager;