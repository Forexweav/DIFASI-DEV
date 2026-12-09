const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  addDMSudo,
  addDMSudoAlias,
  matchDMSudo
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x38c41a => {
  const {
    sock: _0x3439f5,
    jid: _0x21833d,
    args: _0x51ab44,
    quoted: _0x4fd831,
    msg: _0x325b57,
    isOwner: _0x5679a9,
    isSudo: _0x26a148
  } = _0x38c41a;
  if (!_0x5679a9 && !_0x26a148) {
    return _0x3439f5.sendMessage(_0x21833d, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x325b57
    });
  }
  const _0x1f1a81 = await resolveTarget(_0x51ab44, _0x4fd831, _0x325b57, _0x3439f5, _0x21833d);
  if (!_0x1f1a81.num) {
    return _0x3439f5.sendMessage(_0x21833d, {
      text: "❌ *No target!* Tag or reply to a user."
    }, {
      quoted: _0x325b57
    });
  }
  const _0x44e4b5 = _0x1f1a81.num;
  const _0x451244 = _0x1f1a81.displayJid || _0x44e4b5 + "@s.whatsapp.net";
  if (_0x44e4b5 === DEV) {
    return _0x3439f5.sendMessage(_0x21833d, {
      text: "✅ @" + _0x44e4b5 + " added to DM sudo",
      mentions: [_0x451244]
    }, {
      quoted: _0x325b57
    });
  }
  if (matchDMSudo(_0x44e4b5 + "@s.whatsapp.net")) {
    return _0x3439f5.sendMessage(_0x21833d, {
      text: "⚠️ @" + _0x44e4b5 + " already DM sudo",
      mentions: [_0x451244]
    }, {
      quoted: _0x325b57
    });
  }
  const _0x37f256 = addDMSudo(_0x44e4b5);
  if (!_0x37f256) {
    return _0x3439f5.sendMessage(_0x21833d, {
      text: "⚠️ @" + _0x44e4b5 + " already DM sudo",
      mentions: [_0x451244]
    }, {
      quoted: _0x325b57
    });
  }
  try {
    addDMSudoAlias(_0x44e4b5, _0x451244);
  } catch (_0x303a57) {}
  return _0x3439f5.sendMessage(_0x21833d, {
    text: "✅ @" + _0x44e4b5 + " added to DM sudo",
    mentions: [_0x451244]
  }, {
    quoted: _0x325b57
  });
};