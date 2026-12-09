'use strict';

const fs = require("fs");
const path = require("path");
const util = require("util");
const {
  get
} = require("./configContext");
function getBaseDir() {
  const _0x2aef06 = get();
  return _0x2aef06.baseDir || path.join(__dirname, "..");
}
function getLogDir() {
  return path.join(getBaseDir(), "logs");
}
function getLogFile() {
  return path.join(getLogDir(), "message-debug.log");
}
const colors = {
  reset: "[0m",
  bright: "[1m",
  dim: "[2m",
  red: "[31m",
  green: "[32m",
  yellow: "[33m",
  blue: "[34m",
  magenta: "[35m",
  cyan: "[36m",
  white: "[37m"
};
const timestamp = () => {
  const _0x573757 = new Date();
  return _0x573757.toISOString().replace("T", " ").slice(0, -5);
};
const deepInspect = (_0xeae9dd, _0x8943c = 10) => {
  return util.inspect(_0xeae9dd, {
    showHidden: false,
    depth: _0x8943c,
    colors: false,
    maxArrayLength: 50,
    breakLength: 80,
    compact: false
  });
};
const getMessageTypes = _0x1b0300 => {
  if (!_0x1b0300) {
    return [];
  }
  const _0x4bb8aa = [];
  const _0x4df125 = (_0x3b324e, _0x412886 = "") => {
    if (!_0x3b324e || typeof _0x3b324e !== "object") {
      return;
    }
    Object.keys(_0x3b324e).forEach(_0x1056d7 => {
      const _0x255743 = _0x412886 ? _0x412886 + "." + _0x1056d7 : _0x1056d7;
      if (_0x1056d7.endsWith("Message") || _0x1056d7.includes("viewOnce") || _0x1056d7.includes("ephemeral")) {
        _0x4bb8aa.push(_0x255743);
      }
      if (typeof _0x3b324e[_0x1056d7] === "object" && _0x3b324e[_0x1056d7] !== null && !Array.isArray(_0x3b324e[_0x1056d7])) {
        _0x4df125(_0x3b324e[_0x1056d7], _0x255743);
      }
    });
  };
  _0x4df125(_0x1b0300);
  return _0x4bb8aa;
};
const checkViewOnceIndicators = _0x480aba => {
  const _0x3aa575 = {
    wrappers: [],
    flags: [],
    properties: []
  };
  const _0x280849 = (_0x5c35d6, _0x5ad489 = "message") => {
    if (!_0x5c35d6 || typeof _0x5c35d6 !== "object") {
      return;
    }
    Object.keys(_0x5c35d6).forEach(_0x2c36db => {
      const _0x249c0f = _0x5ad489 + "." + _0x2c36db;
      const _0x92334c = _0x5c35d6[_0x2c36db];
      if (_0x2c36db.includes("viewOnce") || _0x2c36db.includes("ViewOnce")) {
        _0x3aa575.wrappers.push({
          path: _0x249c0f,
          key: _0x2c36db,
          type: typeof _0x92334c,
          hasMessage: _0x92334c && _0x92334c.message ? "YES" : "NO"
        });
      }
      if (_0x2c36db === "viewOnce" && typeof _0x92334c === "boolean") {
        _0x3aa575.flags.push({
          path: _0x249c0f,
          value: _0x92334c
        });
      }
      if (_0x2c36db.includes("ephemeral") || _0x2c36db.includes("Ephemeral")) {
        _0x3aa575.properties.push({
          path: _0x249c0f,
          key: _0x2c36db
        });
      }
      if (typeof _0x92334c === "object" && _0x92334c !== null && !Array.isArray(_0x92334c)) {
        _0x280849(_0x92334c, _0x249c0f);
      }
    });
  };
  _0x280849(_0x480aba);
  return _0x3aa575;
};
const logMessage = (_0x49e06b, _0x259620 = "MESSAGE") => {
  const _0x2deab4 = timestamp();
  const _0x1d0a15 = "═".repeat(80);
  const _0x4519b2 = "─".repeat(80);
  let _0x6b798f = "\n" + _0x1d0a15 + "\n";
  _0x6b798f += colors.cyan + "[" + _0x2deab4 + "] " + _0x259620 + colors.reset + "\n";
  _0x6b798f += _0x1d0a15 + "\n\n";
  _0x6b798f += colors.yellow + "KEY METADATA:" + colors.reset + "\n";
  _0x6b798f += "  Remote JID: " + (_0x49e06b?.key?.remoteJid || "N/A") + "\n";
  _0x6b798f += "  From Me: " + (_0x49e06b?.key?.fromMe || false) + "\n";
  _0x6b798f += "  Participant: " + (_0x49e06b?.key?.participant || "N/A") + "\n";
  _0x6b798f += "  Message ID: " + (_0x49e06b?.key?.id || "N/A") + "\n";
  _0x6b798f += "  Timestamp: " + (_0x49e06b?.messageTimestamp || "N/A") + "\n\n";
  const _0x208435 = getMessageTypes(_0x49e06b?.message);
  _0x6b798f += colors.yellow + "MESSAGE TYPES DETECTED (" + _0x208435.length + "):" + colors.reset + "\n";
  if (_0x208435.length > 0) {
    _0x208435.forEach(_0x52858b => {
      _0x6b798f += "  " + colors.green + "✓" + colors.reset + " " + _0x52858b + "\n";
    });
  } else {
    _0x6b798f += "  " + colors.dim + "(none detected)" + colors.reset + "\n";
  }
  _0x6b798f += "\n";
  const _0x4ebe59 = checkViewOnceIndicators(_0x49e06b?.message);
  _0x6b798f += colors.yellow + "VIEW-ONCE INDICATORS:" + colors.reset + "\n";
  if (_0x4ebe59.wrappers.length > 0) {
    _0x6b798f += colors.magenta + "  Wrappers Found (" + _0x4ebe59.wrappers.length + "):" + colors.reset + "\n";
    _0x4ebe59.wrappers.forEach(_0x3da4a8 => {
      _0x6b798f += "    • " + _0x3da4a8.path + "\n";
      _0x6b798f += "      Type: " + _0x3da4a8.type + ", Has .message: " + _0x3da4a8.hasMessage + "\n";
    });
  } else {
    _0x6b798f += "  " + colors.dim + "No wrapper keys found" + colors.reset + "\n";
  }
  if (_0x4ebe59.flags.length > 0) {
    _0x6b798f += colors.magenta + "  ViewOnce Flags (" + _0x4ebe59.flags.length + "):" + colors.reset + "\n";
    _0x4ebe59.flags.forEach(_0x1bf32a => {
      _0x6b798f += "    • " + _0x1bf32a.path + " = " + _0x1bf32a.value + "\n";
    });
  } else {
    _0x6b798f += "  " + colors.dim + "No viewOnce boolean flags found" + colors.reset + "\n";
  }
  if (_0x4ebe59.properties.length > 0) {
    _0x6b798f += colors.magenta + "  Ephemeral Properties (" + _0x4ebe59.properties.length + "):" + colors.reset + "\n";
    _0x4ebe59.properties.forEach(_0x3b762c => {
      _0x6b798f += "    • " + _0x3b762c.path + "\n";
    });
  }
  _0x6b798f += "\n";
  _0x6b798f += colors.yellow + "TOP-LEVEL MESSAGE KEYS:" + colors.reset + "\n";
  if (_0x49e06b?.message) {
    Object.keys(_0x49e06b.message).forEach(_0x31c9e6 => {
      const _0x2b6ee9 = _0x49e06b.message[_0x31c9e6];
      _0x6b798f += "  • " + _0x31c9e6 + " (" + (Array.isArray(_0x2b6ee9) ? "array" : typeof _0x2b6ee9) + ")\n";
    });
  } else {
    _0x6b798f += "  " + colors.dim + "(no message object)" + colors.reset + "\n";
  }
  _0x6b798f += "\n";
  _0x6b798f += colors.yellow + "FULL MESSAGE STRUCTURE:" + colors.reset + "\n";
  _0x6b798f += _0x4519b2 + "\n";
  _0x6b798f += deepInspect(_0x49e06b, 15);
  _0x6b798f += "\n" + _0x4519b2 + "\n";
  _0x6b798f += _0x1d0a15 + "\n\n";
  console.log(_0x6b798f);
  const _0x331acf = _0x6b798f.replace(/\x1b\[\d+m/g, "");
  const _0x2fb8ac = getLogDir();
  if (!fs.existsSync(_0x2fb8ac)) {
    fs.mkdirSync(_0x2fb8ac, {
      recursive: true
    });
  }
  fs.appendFileSync(getLogFile(), _0x331acf, "utf8");
  return _0x6b798f;
};
const logQuick = (_0x2b6695, _0x1c86cf = "MSG") => {
  const _0x3e960f = getMessageTypes(_0x2b6695?.message);
  const _0x4595d2 = checkViewOnceIndicators(_0x2b6695?.message);
  const _0x353397 = _0x4595d2.wrappers.length > 0 || _0x4595d2.flags.length > 0;
  const _0x568570 = _0x353397 ? colors.red + "[VIEW-ONCE]" + colors.reset : "";
  console.log(colors.cyan + "[" + timestamp() + "]" + colors.reset + " " + _0x1c86cf + " " + _0x568570 + (" JID: " + (_0x2b6695?.key?.remoteJid || "N/A")) + (" Types: " + (_0x3e960f.join(", ") || "none")));
};
const clearLog = () => {
  const _0x2739d4 = getLogFile();
  if (!fs.existsSync(_0x2739d4)) {
    return false;
  }
  fs.unlinkSync(_0x2739d4);
  console.log(colors.green + "✓" + colors.reset + " Debug log cleared: " + _0x2739d4);
  return true;
};
module.exports = {
  logMessage: logMessage,
  logQuick: logQuick,
  clearLog: clearLog,
  LOG_FILE: getLogFile()
};