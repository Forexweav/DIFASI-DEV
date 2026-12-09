const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  remDMSudo
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x3fa08e => {
  const {
    sock: _0x103307,
    jid: _0xdd9f9e,
    args: _0x7ac055,
    quoted: _0x5c426e,
    msg: _0xd0b782,
    isOwner: _0x22e14c,
    isSudo: _0xffc089
  } = _0x3fa08e;
  if (!_0x22e14c && !_0xffc089) {
    return _0x103307.sendMessage(_0xdd9f9e, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0xd0b782
    });
  }
  const _0x56e932 = await resolveTarget(_0x7ac055, _0x5c426e, _0xd0b782, _0x103307, _0xdd9f9e);
  if (!_0x56e932.num) {
    return _0x103307.sendMessage(_0xdd9f9e, {
      text: "❌ *No target!* Tag or reply to a user."
    }, {
      quoted: _0xd0b782
    });
  }
  const _0x3b0110 = _0x56e932.num;
  const _0xf1cf9d = _0x56e932.displayJid || _0x3b0110 + "@s.whatsapp.net";
  if (_0x3b0110 === DEV) {
    return _0x103307.sendMessage(_0xdd9f9e, {
      text: "❌ *Cannot remove dev*"
    }, {
      quoted: _0xd0b782
    });
  }
  const _0x130b9b = remDMSudo(_0x3b0110);
  if (!_0x130b9b) {
    return _0x103307.sendMessage(_0xdd9f9e, {
      text: "⚠️ @" + _0x3b0110 + " not in DM sudo",
      mentions: [_0xf1cf9d]
    }, {
      quoted: _0xd0b782
    });
  }
  return _0x103307.sendMessage(_0xdd9f9e, {
    text: "✅ @" + _0x3b0110 + " removed from DM sudo",
    mentions: [_0xf1cf9d]
  }, {
    quoted: _0xd0b782
  });
};