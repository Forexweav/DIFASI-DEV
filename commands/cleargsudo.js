const {
  getGSudoEntries,
  clearGSudo,
  addGSudo,
  addGSudoAlias
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x2544ab => {
  const {
    sock: _0xe48e30,
    jid: _0x9cf7ef,
    msg: _0x4f256b,
    isOwner: _0x3a9590,
    isSudo: _0x382e95
  } = _0x2544ab;
  if (!_0x3a9590 && !_0x382e95) {
    return _0xe48e30.sendMessage(_0x9cf7ef, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x4f256b
    });
  }
  const _0x1922b2 = getGSudoEntries().find(_0x38121d => _0x38121d.num === DEV) || null;
  clearGSudo();
  if (_0x1922b2) {
    addGSudo(DEV);
    for (const _0x3c0fa0 of _0x1922b2.aliases || []) {
      try {
        addGSudoAlias(DEV, _0x3c0fa0);
      } catch (_0x483d8f) {}
    }
  }
  return _0xe48e30.sendMessage(_0x9cf7ef, {
    text: "✅ Group sudo cleared"
  }, {
    quoted: _0x4f256b
  });
};