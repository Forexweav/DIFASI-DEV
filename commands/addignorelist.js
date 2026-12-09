const {
  getIgnoreList,
  addIgnore
} = require("../lib/ignoreStore");
module.exports = async _0x4090d4 => {
  const {
    reply: _0x597fa0,
    jid: _0x3526ee,
    fromGroup: _0x238003,
    isSudo: _0x302ed1,
    args: _0x247d6b
  } = _0x4090d4;
  if (!_0x302ed1) {
    return _0x597fa0("❌ Owner/sudo only!");
  }
  const _0x3431bf = _0x247d6b[0] || _0x3526ee;
  const _0x39f5cc = getIgnoreList().includes(_0x3431bf);
  if (_0x39f5cc) {
    return _0x597fa0("⚠️ _" + _0x3431bf + " is already in the ignore list!_");
  }
  const _0x123867 = addIgnore(_0x3431bf);
  if (!_0x123867) {
    return _0x597fa0("❌ Failed to add to ignore list.");
  }
  const _0x5ba829 = _0x238003 && _0x3431bf === _0x3526ee ? "This group" : _0x3431bf;
  await _0x597fa0("✅ *" + _0x5ba829 + "* added to ignore list\n Bot will go dark here\n_Use .remignorelist to restore_\n");
};