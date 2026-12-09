'use strict';

const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
const emojiBlob = require("../lib/emojiBlob.json");
const VALID_EMOJIS = new Set(emojiBlob);
function getBaseDir() {
  const _0x3a150e = get();
  return _0x3a150e.baseDir || path.join(__dirname, "..");
}
function getFilePath() {
  return path.join(getBaseDir(), "data", "autoreact.json");
}
function defaultState() {
  return {
    mode: "off",
    customChats: [],
    globalEmojis: [],
    chatEmojis: {}
  };
}
function loadState() {
  try {
    const _0x3caf54 = getFilePath();
    if (!fs.existsSync(_0x3caf54)) {
      return defaultState();
    }
    const _0x2dddba = JSON.parse(fs.readFileSync(_0x3caf54, "utf8"));
    return {
      ...defaultState(),
      ..._0x2dddba,
      customChats: Array.isArray(_0x2dddba.customChats) ? _0x2dddba.customChats : [],
      globalEmojis: Array.isArray(_0x2dddba.globalEmojis) ? _0x2dddba.globalEmojis : [],
      chatEmojis: _0x2dddba.chatEmojis && typeof _0x2dddba.chatEmojis === "object" ? _0x2dddba.chatEmojis : {}
    };
  } catch (_0x4e1624) {
    return defaultState();
  }
}
function saveState(_0x2dc97f) {
  try {
    const _0x13511a = getFilePath();
    fs.mkdirSync(path.dirname(_0x13511a), {
      recursive: true
    });
    fs.writeFileSync(_0x13511a, JSON.stringify(_0x2dc97f, null, 2));
    return true;
  } catch (_0x4090b8) {
    return false;
  }
}
function validateEmojis(_0xf6b3a1) {
  const _0x2b885a = [];
  const _0x2573ac = [];
  for (const _0x3d5115 of _0xf6b3a1) {
    if (VALID_EMOJIS.has(_0x3d5115)) {
      _0x2b885a.push(_0x3d5115);
    } else {
      _0x2573ac.push(_0x3d5115);
    }
  }
  return {
    valid: _0x2b885a,
    invalid: _0x2573ac
  };
}
function extractEmojis(_0x475bb0) {
  if (!_0x475bb0 || typeof _0x475bb0 !== "string") {
    return [];
  }
  const _0x19df49 = [];
  try {
    const _0x4f42c2 = new Intl.Segmenter(undefined, {
      granularity: "grapheme"
    });
    for (const _0x2c8d32 of _0x4f42c2.segment(_0x475bb0.trim())) {
      const _0x3d28c9 = _0x2c8d32.segment;
      if (/\p{Emoji_Presentation}/u.test(_0x3d28c9) || /\p{Extended_Pictographic}/u.test(_0x3d28c9)) {
        _0x19df49.push(_0x3d28c9);
      }
    }
  } catch (_0x1fb0f8) {
    _0x19df49.push(..._0x475bb0.trim().split(/\s+/).filter(_0x5d805f => /\p{Extended_Pictographic}/u.test(_0x5d805f)));
  }
  return [...new Set(_0x19df49)];
}
module.exports = {
  getState: loadState,
  saveState: saveState,
  setMode(_0x156640) {
    const _0x34288b = loadState();
    _0x34288b.mode = _0x156640;
    saveState(_0x34288b);
  },
  addCustomChat(_0x3347cb) {
    const _0x3b8b0d = loadState();
    if (!_0x3b8b0d.customChats.includes(_0x3347cb)) {
      _0x3b8b0d.customChats.push(_0x3347cb);
      saveState(_0x3b8b0d);
      return true;
    }
    return false;
  },
  removeCustomChat(_0x438522) {
    const _0x2a57ef = loadState();
    const _0x18bae3 = _0x2a57ef.customChats.indexOf(_0x438522);
    if (_0x18bae3 !== -1) {
      _0x2a57ef.customChats.splice(_0x18bae3, 1);
      delete _0x2a57ef.chatEmojis[_0x438522];
      saveState(_0x2a57ef);
      return true;
    }
    return false;
  },
  listCustomChats() {
    return loadState().customChats;
  },
  clearCustomChats() {
    const _0x4c3e45 = loadState();
    _0x4c3e45.customChats = [];
    _0x4c3e45.chatEmojis = {};
    saveState(_0x4c3e45);
  },
  setGlobalEmojis(_0xfc15cf) {
    const _0x1edc66 = loadState();
    _0x1edc66.globalEmojis = _0xfc15cf;
    saveState(_0x1edc66);
  },
  setChatEmojis(_0x270ac0, _0x259170) {
    const _0x465247 = loadState();
    if (!_0x465247.customChats.includes(_0x270ac0)) {
      return false;
    }
    _0x465247.chatEmojis[_0x270ac0] = _0x259170;
    saveState(_0x465247);
    return true;
  },
  resetChatEmojis() {
    const _0x5ba5aa = loadState();
    _0x5ba5aa.chatEmojis = {};
    saveState(_0x5ba5aa);
  },
  validateEmojis: validateEmojis,
  extractEmojis: extractEmojis,
  shouldReact(_0x48c539, _0x3a91a2) {
    const _0x35f058 = loadState();
    if (_0x35f058.customChats.includes(_0x48c539)) {
      return true;
    }
    if (_0x35f058.mode === "off") {
      return false;
    }
    if (_0x35f058.mode === "groups") {
      return _0x3a91a2;
    }
    if (_0x35f058.mode === "dms") {
      return !_0x3a91a2;
    }
    if (_0x35f058.mode === "all") {
      return true;
    }
    return false;
  },
  pickEmoji(_0x2b8477, _0x115cd0) {
    const _0xc8311a = loadState();
    if (_0xc8311a.customChats.includes(_0x2b8477)) {
      const _0x1fa76a = _0xc8311a.chatEmojis[_0x2b8477] && _0xc8311a.chatEmojis[_0x2b8477].length > 0 ? _0xc8311a.chatEmojis[_0x2b8477] : _0xc8311a.globalEmojis.length > 0 ? _0xc8311a.globalEmojis : Array.from(VALID_EMOJIS);
      return _0x1fa76a[Math.floor(Math.random() * _0x1fa76a.length)] || null;
    }
    if (_0xc8311a.mode === "off") {
      return null;
    }
    if (_0xc8311a.mode === "groups" && !_0x115cd0) {
      return null;
    }
    if (_0xc8311a.mode === "dms" && _0x115cd0) {
      return null;
    }
    const _0x3b4c1e = _0xc8311a.globalEmojis.length > 0 ? _0xc8311a.globalEmojis : Array.from(VALID_EMOJIS);
    return _0x3b4c1e[Math.floor(Math.random() * _0x3b4c1e.length)] || null;
  }
};