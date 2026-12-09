'use strict';

const {
  jidToNum,
  isBotAdmin,
  isSenderAdmin,
  getGroupSettings
} = require("./utils");
const {
  get
} = require("./configContext");
const WINDOW_MS = 10000;
const MIN_MSGS = 3;
const MIN_GAP_MS = 3000;
const DEFERRED_MSG_DELAY = 4000;
const MEDIA_TYPES = new Set(["imageMessage", "videoMessage", "audioMessage", "documentMessage", "stickerMessage"]);
const isMediaType = (_0x16b7a8, _0x4a1bd2) => {
  if (MEDIA_TYPES.has(_0x16b7a8)) {
    return true;
  }
  const _0x2916ca = _0x4a1bd2?.message?.[_0x16b7a8]?.message;
  if (_0x2916ca) {
    return MEDIA_TYPES.has(Object.keys(_0x2916ca)[0]);
  }
  return false;
};
const isStickerType = (_0x4451ce, _0x13d178) => {
  if (_0x4451ce === "stickerMessage") {
    return true;
  }
  return !!_0x13d178?.message?.[_0x4451ce]?.message?.stickerMessage;
};
const instances = new Map();
function getBaseDir() {
  const _0x543594 = get();
  return _0x543594.baseDir || "default";
}
function getInstance() {
  const _0x3ebdea = getBaseDir();
  if (!instances.has(_0x3ebdea)) {
    instances.set(_0x3ebdea, new AntiSpam());
  }
  return instances.get(_0x3ebdea);
}
class AntiSpam {
  constructor() {
    this.userHistory = new Map();
    this.recentlyNuked = new Set();
    this.nukeQueue = [];
    this._startIntervals();
  }
  _startIntervals() {
    setInterval(() => {
      const _0x22e840 = Date.now();
      for (const [_0x5e2b9e, _0x3c1826] of this.userHistory.entries()) {
        const _0x46ceed = _0x3c1826.filter(_0x30e60b => _0x22e840 - _0x30e60b.time < WINDOW_MS);
        if (_0x46ceed.length === 0) {
          this.userHistory.delete(_0x5e2b9e);
        } else {
          this.userHistory.set(_0x5e2b9e, _0x46ceed);
        }
      }
    }, 60000);
    setInterval(() => this.recentlyNuked.clear(), 300000);
    setInterval(async () => {
      const _0x1bf0e4 = Date.now();
      while (this.nukeQueue.length > 0 && this.nukeQueue[0].sendAt <= _0x1bf0e4) {
        const {
          sock: _0x1ba962,
          jid: _0x50344f,
          text: _0x3f4f83,
          mentions: _0x12c54d
        } = this.nukeQueue.shift();
        try {
          await _0x1ba962.sendMessage(_0x50344f, {
            text: _0x3f4f83,
            mentions: _0x12c54d
          });
        } catch (_0x335ad8) {}
      }
    }, 1000);
  }
  queueNukeMessage(_0x1352f6, _0x10ca87, _0x9b732b, _0x2a8987) {
    this.nukeQueue.push({
      sock: _0x1352f6,
      jid: _0x10ca87,
      text: _0x9b732b,
      mentions: _0x2a8987,
      sendAt: Date.now() + DEFERRED_MSG_DELAY
    });
    this.nukeQueue.sort((_0x5f216e, _0x27bf31) => _0x5f216e.sendAt - _0x27bf31.sendAt);
  }
  checkSpam(_0xd9db6f, _0x5a7680, _0x22810d) {
    if (this.recentlyNuked.has(_0xd9db6f)) {
      return {
        spam: false,
        type: null
      };
    }
    const _0x26026a = Date.now();
    const _0x5c80ef = isStickerType(_0x5a7680, _0x22810d) ? "sticker" : isMediaType(_0x5a7680, _0x22810d) ? "media" : "text";
    let _0x37ea40 = this.userHistory.get(_0xd9db6f) || [];
    _0x37ea40.push({
      time: _0x26026a,
      type: _0x5c80ef
    });
    _0x37ea40 = _0x37ea40.filter(_0xb3db7a => _0x26026a - _0xb3db7a.time < WINDOW_MS);
    this.userHistory.set(_0xd9db6f, _0x37ea40);
    if (_0x37ea40.length < MIN_MSGS) {
      return {
        spam: false,
        type: null
      };
    }
    let _0x498881 = 0;
    for (let _0x209731 = 1; _0x209731 < _0x37ea40.length; _0x209731++) {
      _0x498881 += _0x37ea40[_0x209731].time - _0x37ea40[_0x209731 - 1].time;
    }
    const _0x2eb0ef = _0x498881 / (_0x37ea40.length - 1);
    const _0x3a3f39 = _0x2eb0ef < MIN_GAP_MS;
    if (_0x3a3f39) {
      this.recentlyNuked.add(_0xd9db6f);
      const _0x36411e = {};
      for (const _0x3fe026 of _0x37ea40) {
        _0x36411e[_0x3fe026.type] = (_0x36411e[_0x3fe026.type] || 0) + 1;
      }
      const _0x2e88ba = Object.entries(_0x36411e).sort((_0xf0b91f, _0x2b803a) => _0x2b803a[1] - _0xf0b91f[1])[0][0];
      this.userHistory.delete(_0xd9db6f);
      return {
        spam: true,
        type: _0x2e88ba
      };
    }
    return {
      spam: false,
      type: null
    };
  }
  async enforceAntiSpam(_0x2b6603, _0x32d72a, _0x12e391) {
    try {
      const _0x3dcb43 = await isBotAdmin(_0x2b6603, _0x12e391);
      if (!_0x3dcb43) {
        return false;
      }
      const _0x524ce0 = getGroupSettings(_0x12e391);
      if (!_0x524ce0.antispam) {
        return false;
      }
      const _0x37e276 = _0x32d72a.key.participant || _0x32d72a.key.remoteJid;
      if (!_0x37e276) {
        return false;
      }
      if (await isSenderAdmin(_0x2b6603, _0x12e391, _0x37e276)) {
        return false;
      }
      const _0x3cef9f = Object.keys(_0x32d72a.message || {})[0];
      if (!_0x3cef9f) {
        return false;
      }
      const {
        spam: _0x58df7b,
        type: _0x19c6ae
      } = this.checkSpam(_0x37e276, _0x3cef9f, _0x32d72a);
      if (!_0x58df7b) {
        return false;
      }
      const _0x1a657f = jidToNum(_0x37e276);
      const _0x3216b6 = _0x19c6ae === "sticker" ? "sticker spam" : _0x19c6ae === "media" ? "media spam" : "spam";
      try {
        await _0x2b6603.groupParticipantsUpdate(_0x12e391, [_0x37e276], "remove");
      } catch (_0x5a9c39) {
        return false;
      }
      this.queueNukeMessage(_0x2b6603, _0x12e391, "🚫 @" + _0x1a657f + " was nuked for " + _0x3216b6 + "!", [_0x37e276]);
      return true;
    } catch (_0x3cd02a) {
      return false;
    }
  }
}
module.exports = {
  enforceAntiSpam: (_0x4870b8, _0x15ef61, _0x2eee8e) => getInstance().enforceAntiSpam(_0x4870b8, _0x15ef61, _0x2eee8e),
  checkSpam: (_0x41223e, _0x593a16, _0x31f0b5) => getInstance().checkSpam(_0x41223e, _0x593a16, _0x31f0b5)
};