;
(() => {
  const {
    execSync: _0x21c133
  } = require("child_process");
  const _0x40afcd = require("fs");
  const _0x6ad666 = require("path");
  const _0x2e1f1c = _0x6ad666.join(__dirname, "node_modules", "@whiskeysockets", "baileys");
  if (!_0x40afcd.existsSync(_0x2e1f1c)) {
    console.log("[36m[DIFASI BOT][0m Dependencies not found. Installing...");
    try {
      _0x21c133("npm install --legacy-peer-deps", {
        stdio: "inherit",
        cwd: __dirname
      });
      console.log("[32m[✅ DONE][0m Starting bot...\n");
    } catch (_0x5bdb86) {
      console.error("[31m[❌ ERROR][0m npm install failed");
      process.exit(1);
    }
  }
})();
try {
  require("dotenv").config();
} catch (_0x15e43e) {}
require("./lib/noisesilencer");
const path = require("path");
const fs = require("fs");
const logger = require("./lib/logger");
const myTmp = path.join(__dirname, "tmp");
if (!fs.existsSync(myTmp)) {
  fs.mkdirSync(myTmp, {
    recursive: true
  });
}
process.env.TMPDIR = myTmp;
process.env.TEMP = myTmp;
process.env.TMP = myTmp;
setInterval(() => {
  const _0x1f30fd = process.env.TMPDIR;
  fs.readdirSync(_0x1f30fd).forEach(_0x2718db => {
    const _0x310b3b = path.join(_0x1f30fd, _0x2718db);
    const _0x362720 = fs.statSync(_0x310b3b);
    if (Date.now() - _0x362720.mtimeMs > 600000) {
      try {
        fs.unlinkSync(_0x310b3b);
      } catch (_0xd901ed) {}
    }
  });
}, 7200000);
const ffmpeg = require("fluent-ffmpeg");
ffmpeg.setFfmpegPath("/usr/bin/ffmpeg");
ffmpeg.setFfprobePath("/usr/bin/ffprobe");
process.env.NEWSLETTER_ID = process.env.NEWSLETTER_ID || "";
process.env.NEWSLETTER_NAME = process.env.NEWSLETTER_NAME || "";
process.env.NEWSLETTER_ACCESSIBILITY_TEXT = process.env.NEWSLETTER_ACCESSIBILITY_TEXT || "";
const originalLog = console.log;
const originalError = console.error;
const originalWarn = console.warn;
const isCryptoDump = _0x379cbc => {
  const _0x113326 = _0x379cbc.map(_0x3f5644 => typeof _0x3f5644 === "string" ? _0x3f5644 : JSON.stringify(_0x3f5644)).join(" ");
  return _0x113326.includes("chainKey") || _0x113326.includes("ephemeralKeyPair") || _0x113326.includes("registrationId") || _0x113326.includes("rootKey") || _0x113326.includes("baseKey") || _0x113326.includes("currentRatchet") || _0x113326.includes("<Buffer") || _0x113326.includes("pubKey") && _0x113326.includes("privKey");
};
console.log = (..._0x54361e) => {
  if (isCryptoDump(_0x54361e)) {
    return;
  }
  originalLog.apply(console, _0x54361e);
};
console.error = (..._0x2782dd) => {
  if (isCryptoDump(_0x2782dd)) {
    return;
  }
  originalError.apply(console, _0x2782dd);
};
console.warn = (..._0x4f3060) => {
  if (isCryptoDump(_0x4f3060)) {
    return;
  }
  originalWarn.apply(console, _0x4f3060);
};
const commandsPath = path.join(__dirname, "commands");
if (!fs.existsSync(commandsPath)) {
  throw new Error("Commands folder not found: " + commandsPath);
}
const commands = {};
const commandFiles = fs.readdirSync(commandsPath).filter(_0x1a4464 => _0x1a4464.endsWith(".js"));
for (const file of commandFiles) {
  const fullPath = path.join(commandsPath, file);
  try {
    const plugin = require(fullPath);
    commands[path.basename(file, ".js")] = plugin;
    logger.info("Loaded: " + path.basename(file, ".js"));
  } catch (_0x517659) {
    logger.error("SKIP: Failed to load " + file);
    logger.error("Path: " + fullPath);
    logger.error(_0x517659.stack);
  }
}
const watcherPath = path.join(__dirname, "functions", "watcher.js");
if (fs.existsSync(watcherPath)) {
  const {
    setupWatcher
  } = require(watcherPath);
  setupWatcher();
} else {
  console.log("✅ Please Wait ...");
}
const BotManager = require("./functions/botManager");
const {
  startMasterSession
} = require("./functions/masterSession");
const {
  startDashboardServer
} = require("./functions/dashboardServer");
async function launch() {
  const _0x440ae7 = new BotManager({
    commands: commands
  });
  try {
    startDashboardServer({
      manager: _0x440ae7
    });
  } catch (_0x3724dd) {
    console.error("Dashboard server failed to start:", _0x3724dd.message);
  }
  const _0x724e27 = await startMasterSession(commands, _0x440ae7);
  if (_0x724e27) {
    console.log("✅ Connected master");
  }
  await _0x440ae7.loadExistingBots();
  _0x440ae7.startWatcher();
}
process.on("uncaughtException", _0x29e50b => {
  if (_0x29e50b?.code === "UND_ERR_SOCKET") {
    return;
  }
  if (_0x29e50b?.message === "terminated") {
    return;
  }
  if (_0x29e50b?.message?.includes("other side closed")) {
    return;
  }
  console.error(_0x29e50b);
});
process.on("unhandledRejection", _0x23ff5c => {
  if (_0x23ff5c?.code === "UND_ERR_SOCKET") {
    return;
  }
  if (_0x23ff5c?.message === "terminated") {
    return;
  }
  console.error(_0x23ff5c);
});
launch().catch(_0x5dce10 => {
  console.error("Fatal error during launch:", _0x5dce10);
  process.exit(1);
});