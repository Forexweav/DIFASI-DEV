'use strict';

const {
  isBotAdmin,
  isSenderAdmin,
  getGroupSettings,
  addWarn,
  resetWarns,
  jidToNum
} = require("./utils");
const {
  get
} = require("./configContext");
const BOT_WORDS = /\b(sudo|pong|ms\b|uptime|mode|alive|status|menu|owner|version|creator|developer|ping|tag|tagall)\b/i;
const BOT_COMMANDS = new Set(["ping", "menu", "uptime", "status", "mode", "alive", "owner", "version", "about", "help", "commands", "dev", "creator", "tag", "tagall"]);
function hasRepeatedChar(_0x1d82e9) {
  return /(.)\1{6,}/.test(_0x1d82e9);
}
function hasSuspiciousLines(_0x391861) {
  const _0x4c1892 = _0x391861.split("\n");
  if (_0x4c1892.length <= 3) {
    return false;
  }
  let _0x3b7242 = 0;
  let _0x24858e = 0;
  let _0x32c765 = 0;
  let _0x18371f = 0;
  for (const _0x1c8473 of _0x4c1892) {
    const _0x4058ed = _0x1c8473.trim();
    if (!_0x4058ed) {
      continue;
    }
    if (_0x4058ed.length <= 10 && /\s/.test(_0x4058ed) === false) {
      _0x3b7242++;
    }
    if (/^@\d+$/.test(_0x4058ed)) {
      _0x24858e++;
    }
    if (/^\.{3,}$/.test(_0x4058ed.replace(/\s/g, ""))) {
      _0x32c765++;
    }
    if (/^@\d*$/.test(_0x4058ed)) {
      _0x18371f++;
    }
  }
  return _0x3b7242 >= 5 || _0x24858e >= 3 || _0x32c765 >= 3 || _0x18371f >= 4;
}
function isForwardedOrNewsletter(_0x29e6cf) {
  const _0x496206 = _0x29e6cf.message?.extendedTextMessage?.contextInfo || _0x29e6cf.message?.imageMessage?.contextInfo || _0x29e6cf.message?.videoMessage?.contextInfo || _0x29e6cf.message?.documentMessage?.contextInfo || _0x29e6cf.message?.audioMessage?.contextInfo || _0x29e6cf.message?.stickerMessage?.contextInfo;
  if (!_0x496206) {
    return false;
  }
  return _0x496206.isForwarded || !!_0x496206.forwardedNewsletterMessageInfo;
}
function isNonLetterPrefix(_0x4afb2e) {
  return /^[.,?!;:'"#@$%^&*()\-_=+[\]{}|\\<>~`]\w+/.test(_0x4afb2e);
}
function getQuotedInfo(_0x5a5564) {
  const _0x4c2ef1 = _0x5a5564.message?.extendedTextMessage?.contextInfo || _0x5a5564.message?.imageMessage?.contextInfo || _0x5a5564.message?.videoMessage?.contextInfo || _0x5a5564.message?.documentMessage?.contextInfo || _0x5a5564.message?.audioMessage?.contextInfo || _0x5a5564.message?.stickerMessage?.contextInfo;
  if (!_0x4c2ef1 || !_0x4c2ef1.quotedMessage) {
    return null;
  }
  return {
    stanzaId: _0x4c2ef1.stanzaId,
    sender: _0x4c2ef1.participant || _0x4c2ef1.remoteJid
  };
}
const instances = new Map();
function getBaseDir() {
  const _0x209e09 = get();
  return _0x209e09.baseDir || "default";
}
function getInstance() {
  const _0x163fbf = getBaseDir();
  if (!instances.has(_0x163fbf)) {
    instances.set(_0x163fbf, new AntiBot());
  }
  return instances.get(_0x163fbf);
}
class AntiBot {
  constructor() {
    this.userLastMsgTime = new Map();
    this.botWordTimer = new Map();
    this.msgTimestamps = new Map();
    this.userHistory = new Map();
    this.recentlyNuked = new Set();
    this._startIntervals();
  }
  _startIntervals() {
    setInterval(() => {
      const _0x296147 = Date.now() - 10000;
      for (const [_0x556243, _0x68994c] of this.msgTimestamps) {
        if (_0x68994c < _0x296147) {
          this.msgTimestamps.delete(_0x556243);
        }
      }
    }, 300000);
    setInterval(() => {
      const _0x284df2 = Date.now() - 15000;
      for (const [_0x10bd8d, _0x13bbf9] of this.userHistory.entries()) {
        const _0x570687 = _0x13bbf9.filter(_0x1d73fa => _0x1d73fa.time > _0x284df2);
        if (_0x570687.length === 0) {
          this.userHistory.delete(_0x10bd8d);
        } else {
          this.userHistory.set(_0x10bd8d, _0x570687);
        }
      }
    }, 60000);
    setInterval(() => this.recentlyNuked.clear(), 300000);
  }
  async enforce(_0x5271fd, _0x2b844e, _0x53d440, _0x5a6df4, _0x271cc3) {
    try {
      if (!(await isBotAdmin(_0x5271fd, _0x53d440))) {
        return;
      }
      const _0x3013fc = getGroupSettings(_0x53d440);
      if (!_0x3013fc.antibot) {
        return;
      }
      if (_0x2b844e.key.fromMe) {
        return;
      }
      if (await isSenderAdmin(_0x5271fd, _0x53d440, _0x5a6df4)) {
        return;
      }
      const _0x16c990 = _0x3013fc.antibotAction || "warn";
      if (!["warn", "delete", "kick", "remove"].includes(_0x16c990)) {
        return;
      }
      const _0x1a3db9 = jidToNum(_0x5a6df4);
      if (this.recentlyNuked.has(_0x5a6df4)) {
        return;
      }
      const _0x36fabd = Date.now();
      const _0x42634a = (_0x2b844e.message?.conversation || _0x2b844e.message?.extendedTextMessage?.text || _0x2b844e.message?.imageMessage?.caption || _0x2b844e.message?.videoMessage?.caption || _0x2b844e.message?.documentMessage?.caption || _0x2b844e.message?.audioMessage?.caption || "").trim();
      const _0xe07aa8 = _0x271cc3.getStatus(_0x5a6df4);
      const _0x4a4a2e = this.userLastMsgTime.get(_0x5a6df4) || 0;
      this.userLastMsgTime.set(_0x5a6df4, _0x36fabd);
      const _0x2f742b = getQuotedInfo(_0x2b844e);
      const _0x678e22 = _0x5271fd.user?.id?.replace(/:[0-9]+@/, "@") || _0x5271fd.user?.id || "";
      const _0x497e56 = _0x2f742b?.sender ? (_0x2f742b.sender || "").replace(/:[0-9]+@/, "@") === _0x678e22 : false;
      let _0x1074da = false;
      if (_0x2f742b?.stanzaId) {
        const _0x5f34eb = this.msgTimestamps.get(_0x2f742b.stanzaId);
        if (_0x5f34eb && _0x36fabd - _0x5f34eb < 1000) {
          _0x1074da = true;
        }
      }
      this.msgTimestamps.set(_0x2b844e.key.id, _0x36fabd);
      if (!_0x1074da) {
        if (_0x36fabd - _0x4a4a2e < 1000) {
          _0x1074da = true;
        }
        if (!_0x1074da && _0x42634a.length > 50 && !_0xe07aa8.typing && !_0xe07aa8.recording) {
          _0x1074da = true;
        }
        if (!_0x1074da && _0x497e56 && _0x42634a.length < 200 && BOT_WORDS.test(_0x42634a)) {
          _0x1074da = true;
        }
        if (!_0x1074da && _0x497e56 && _0x42634a.length <= 20 && BOT_COMMANDS.has(_0x42634a.toLowerCase())) {
          _0x1074da = true;
        }
        if (!_0x1074da && hasRepeatedChar(_0x42634a)) {
          _0x1074da = true;
        }
        if (!_0x1074da && hasSuspiciousLines(_0x42634a)) {
          _0x1074da = true;
        }
        if (!_0x1074da && isNonLetterPrefix(_0x42634a) && !_0xe07aa8.typing) {
          _0x1074da = true;
        }
        if (!_0x1074da && !_0xe07aa8.typing && !_0xe07aa8.recording && _0x42634a.length > 10) {
          const _0xe92da5 = _0x271cc3.addGhostStrike(_0x5a6df4);
          if (_0xe92da5 >= 3) {
            _0x1074da = true;
          }
        }
        if (!_0x1074da && isForwardedOrNewsletter(_0x2b844e)) {
          if (_0x42634a.length > 50 || hasRepeatedChar(_0x42634a) || hasSuspiciousLines(_0x42634a) || BOT_WORDS.test(_0x42634a) || isNonLetterPrefix(_0x42634a)) {
            _0x1074da = true;
          }
        }
        if (!_0x1074da && _0x42634a && _0x42634a.length > 50 && !_0xe07aa8.typing && !_0xe07aa8.recording) {
          const _0x363963 = Object.keys(_0x2b844e.message || {})[0];
          const _0x32a6b0 = ["imageMessage", "videoMessage", "documentMessage", "audioMessage", "stickerMessage"];
          if (_0x32a6b0.includes(_0x363963)) {
            _0x1074da = true;
          }
        }
        if (!_0x1074da) {
          const _0x58d83a = _0x2f742b?.sender || null;
          const _0x57690d = this.botWordTimer.get(_0x5a6df4);
          const _0xc23b1b = _0x58d83a ? this.botWordTimer.get(_0x58d83a) : null;
          if (_0x57690d && _0x36fabd - _0x57690d < 1000 || _0xc23b1b && _0x36fabd - _0xc23b1b < 1000) {
            _0x1074da = true;
          }
          if (BOT_WORDS.test(_0x42634a)) {
            this.botWordTimer.set(_0x5a6df4, _0x36fabd);
            if (_0x58d83a) {
              this.botWordTimer.set(_0x58d83a, _0x36fabd);
            }
          }
        }
      }
      if (!_0x1074da) {
        let _0x1d62f4 = this.userHistory.get(_0x5a6df4) || [];
        _0x1d62f4.push({
          time: _0x36fabd,
          text: _0x42634a
        });
        _0x1d62f4 = _0x1d62f4.filter(_0x84daf6 => _0x36fabd - _0x84daf6.time < 15000);
        this.userHistory.set(_0x5a6df4, _0x1d62f4);
        if (_0x1d62f4.length >= 3) {
          let _0x17d346 = 0;
          for (let _0x9f03ec = 1; _0x9f03ec < _0x1d62f4.length; _0x9f03ec++) {
            _0x17d346 += _0x1d62f4[_0x9f03ec].time - _0x1d62f4[_0x9f03ec - 1].time;
          }
          const _0x57dcc3 = _0x17d346 / (_0x1d62f4.length - 1);
          if (_0x57dcc3 < 2000) {
            _0x1074da = true;
          }
        }
      }
      if (!_0x1074da) {
        return;
      }
      this.recentlyNuked.add(_0x5a6df4);
      this.userHistory.delete(_0x5a6df4);
      try {
        await _0x5271fd.sendMessage(_0x53d440, {
          delete: _0x2b844e.key
        });
      } catch (_0x3a90fa) {}
      if (_0x16c990 === "delete") {
        return;
      }
      if (_0x16c990 === "kick") {
        try {
          await _0x5271fd.groupParticipantsUpdate(_0x53d440, [_0x5a6df4], "remove");
        } catch (_0x425cf7) {}
        return;
      }
      if (_0x16c990 === "remove") {
        try {
          await _0x5271fd.groupParticipantsUpdate(_0x53d440, [_0x5a6df4], "remove");
          await _0x5271fd.sendMessage(_0x53d440, {
            text: "🤖 @" + _0x1a3db9 + " removed — suspected bot",
            mentions: [_0x5a6df4]
          });
        } catch (_0x5181f6) {}
        return;
      }
      if (_0x16c990 === "warn") {
        const _0x564aa6 = addWarn(_0x53d440, _0x1a3db9, "antibot");
        if (_0x564aa6 >= 3) {
          resetWarns(_0x53d440, _0x1a3db9);
          try {
            await _0x5271fd.groupParticipantsUpdate(_0x53d440, [_0x5a6df4], "remove");
            await _0x5271fd.sendMessage(_0x53d440, {
              text: "🚨 @" + _0x1a3db9 + " removed after *3 warnings!* (bot detection)",
              mentions: [_0x5a6df4]
            });
          } catch (_0x125ec9) {}
        } else {
          await _0x5271fd.sendMessage(_0x53d440, {
            text: "⚠️ *Warning " + _0x564aa6 + "/3* — @" + _0x1a3db9 + "\nBot detected",
            mentions: [_0x5a6df4]
          });
        }
      }
    } catch (_0x1904cf) {}
  }
}
module.exports = {
  enforce: (_0x3878c1, _0x34dfcf, _0x1bd2fc, _0x2a3843, _0x10fc01) => getInstance().enforce(_0x3878c1, _0x34dfcf, _0x1bd2fc, _0x2a3843, _0x10fc01)
};