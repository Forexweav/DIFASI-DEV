'use strict';

const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
const FORBIDDEN = ["emojicmd", "listemojicmd", "clearemojicmd"];
function getBaseDir() {
  const _0x100196 = get();
  return _0x100196.baseDir || path.join(__dirname, "..");
}
function getDbDir() {
  return path.join(getBaseDir(), "src", "emojis");
}
function getDbFile() {
  return path.join(getDbDir(), "emojiDb.json");
}
const loadDb = () => {
  try {
    const _0x284ab2 = getDbFile();
    if (!fs.existsSync(_0x284ab2)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x284ab2, "utf8"));
  } catch (_0x21052d) {
    return {};
  }
};
const saveDb = _0x1021cd => {
  try {
    const _0x58d057 = getDbDir();
    fs.mkdirSync(_0x58d057, {
      recursive: true
    });
    fs.writeFileSync(getDbFile(), JSON.stringify(_0x1021cd, null, 2));
  } catch (_0x19c0a6) {
    console.error("[EMOJI_CMD] save error:", _0x19c0a6.message);
  }
};
const extractEmojiCommand = _0x41a5d7 => {
  if (!_0x41a5d7) {
    return null;
  }
  const _0x2f18e7 = loadDb();
  const _0x6bf56e = Object.keys(_0x2f18e7).sort((_0x240403, _0x8dd0ab) => _0x8dd0ab.length - _0x240403.length);
  for (const _0x4e300d of _0x6bf56e) {
    if (_0x41a5d7.startsWith(_0x4e300d)) {
      const _0xf36d69 = _0x41a5d7.slice(_0x4e300d.length).trim();
      return {
        emoji: _0x4e300d,
        command: _0x2f18e7[_0x4e300d],
        rest: _0xf36d69
      };
    }
  }
  return null;
};
const runEmojiCommand = async (_0x42ea35, _0xcd8241, _0x1b9533, _0x1af117) => {
  try {
    const _0x450c95 = extractEmojiCommand(_0x1b9533.body || "");
    if (!_0x450c95) {
      return false;
    }
    const {
      command: _0x556498,
      rest: _0x17dbf4
    } = _0x450c95;
    if (!_0x1af117[_0x556498]) {
      return false;
    }
    const _0x453d98 = _0x17dbf4 ? _0x17dbf4.split(/\s+/).filter(Boolean) : [];
    const _0xffa31a = {
      ..._0x1b9533,
      command: _0x556498,
      args: _0x453d98,
      body: _0x556498 + (_0x17dbf4 ? " " + _0x17dbf4 : "")
    };
    await _0x1af117[_0x556498](_0xffa31a);
    return true;
  } catch (_0x6d72a6) {
    console.error("[EMOJI_CMD] run error:", _0x6d72a6.message);
    return false;
  }
};
module.exports = {
  loadDb: loadDb,
  saveDb: saveDb,
  extractEmojiCommand: extractEmojiCommand,
  runEmojiCommand: runEmojiCommand,
  FORBIDDEN: FORBIDDEN
};