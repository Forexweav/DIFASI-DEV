const {
  getDMSudoEntries,
  clearDMSudo,
  addDMSudo,
  addDMSudoAlias
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0xd28e4b => {
  const {
    sock: _0x699200,
    jid: _0x27d6f5,
    msg: _0x12f296,
    isOwner: _0x4e525b,
    isSudo: _0x11cb8e
  } = _0xd28e4b;
  if (!_0x4e525b && !_0x11cb8e) {
    return _0x699200.sendMessage(_0x27d6f5, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x12f296
    });
  }
  const _0x2e25a5 = getDMSudoEntries().find(_0x18c8fa => _0x18c8fa.num === DEV) || null;
  clearDMSudo();
  if (_0x2e25a5) {
    addDMSudo(DEV);
    for (const _0x59251d of _0x2e25a5.aliases || []) {
      try {
        addDMSudoAlias(DEV, _0x59251d);
      } catch (_0x36f2ba) {}
    }
  }
  return _0x699200.sendMessage(_0x27d6f5, {
    text: "✅ DM sudo cleared"
  }, {
    quoted: _0x12f296
  });
};