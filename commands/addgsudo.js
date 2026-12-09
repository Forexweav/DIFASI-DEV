const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  addGSudo,
  addGSudoAlias,
  matchGSudo
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x18397c => {
  const {
    sock: _0x1a1cf7,
    jid: _0x836f19,
    args: _0x4fbaef,
    quoted: _0x32f876,
    msg: _0x4ed0cc,
    isOwner: _0x128698,
    isSudo: _0x30ec13
  } = _0x18397c;
  if (!_0x128698 && !_0x30ec13) {
    return _0x1a1cf7.sendMessage(_0x836f19, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x4ed0cc
    });
  }
  const _0x43b200 = await resolveTarget(_0x4fbaef, _0x32f876, _0x4ed0cc, _0x1a1cf7, _0x836f19);
  if (!_0x43b200.num) {
    return _0x1a1cf7.sendMessage(_0x836f19, {
      text: "❌ *No target!* Tag or reply to a user."
    }, {
      quoted: _0x4ed0cc
    });
  }
  const _0x13bea5 = _0x43b200.num;
  const _0x27227f = _0x43b200.displayJid || _0x13bea5 + "@s.whatsapp.net";
  if (_0x13bea5 === DEV) {
    return _0x1a1cf7.sendMessage(_0x836f19, {
      text: "✅ @" + _0x13bea5 + " added to group sudo",
      mentions: [_0x27227f]
    }, {
      quoted: _0x4ed0cc
    });
  }
  if (matchGSudo(_0x13bea5 + "@s.whatsapp.net")) {
    return _0x1a1cf7.sendMessage(_0x836f19, {
      text: "⚠️ @" + _0x13bea5 + " already group sudo",
      mentions: [_0x27227f]
    }, {
      quoted: _0x4ed0cc
    });
  }
  const _0x5b766c = addGSudo(_0x13bea5);
  if (!_0x5b766c) {
    return _0x1a1cf7.sendMessage(_0x836f19, {
      text: "⚠️ @" + _0x13bea5 + " already group sudo",
      mentions: [_0x27227f]
    }, {
      quoted: _0x4ed0cc
    });
  }
  try {
    addGSudoAlias(_0x13bea5, _0x27227f);
  } catch (_0x5e306c) {}
  return _0x1a1cf7.sendMessage(_0x836f19, {
    text: "✅ @" + _0x13bea5 + " added to group sudo",
    mentions: [_0x27227f]
  }, {
    quoted: _0x4ed0cc
  });
};