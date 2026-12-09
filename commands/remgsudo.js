const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  remGSudo
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x2948d3 => {
  const {
    sock: _0x3ea3a4,
    jid: _0x4d2aba,
    args: _0x19857e,
    quoted: _0x24a23a,
    msg: _0x448459,
    isOwner: _0x136fe0,
    isSudo: _0x2f4ddb
  } = _0x2948d3;
  if (!_0x136fe0 && !_0x2f4ddb) {
    return _0x3ea3a4.sendMessage(_0x4d2aba, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x448459
    });
  }
  const _0x5b958a = await resolveTarget(_0x19857e, _0x24a23a, _0x448459, _0x3ea3a4, _0x4d2aba);
  if (!_0x5b958a.num) {
    return _0x3ea3a4.sendMessage(_0x4d2aba, {
      text: "❌ *No target!* Tag or reply to a user."
    }, {
      quoted: _0x448459
    });
  }
  const _0x3648e4 = _0x5b958a.num;
  const _0x91a23 = _0x5b958a.displayJid || _0x3648e4 + "@s.whatsapp.net";
  if (_0x3648e4 === DEV) {
    return _0x3ea3a4.sendMessage(_0x4d2aba, {
      text: "❌ *Cannot remove dev*"
    }, {
      quoted: _0x448459
    });
  }
  const _0x40a192 = remGSudo(_0x3648e4);
  if (!_0x40a192) {
    return _0x3ea3a4.sendMessage(_0x4d2aba, {
      text: "⚠️ @" + _0x3648e4 + " not in group sudo",
      mentions: [_0x91a23]
    }, {
      quoted: _0x448459
    });
  }
  return _0x3ea3a4.sendMessage(_0x4d2aba, {
    text: "✅ @" + _0x3648e4 + " removed from group sudo",
    mentions: [_0x91a23]
  }, {
    quoted: _0x448459
  });
};