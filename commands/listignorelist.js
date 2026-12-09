const {
  getIgnoreList
} = require("../lib/ignoreStore");
module.exports = async _0x15a003 => {
  const {
    reply: _0x33696b,
    isSudo: _0x32d2ab
  } = _0x15a003;
  if (!_0x32d2ab) {
    return _0x33696b("❌ Owner/sudo only!");
  }
  const _0x1270f8 = getIgnoreList();
  if (!_0x1270f8.length) {
    return _0x33696b("\n🔊 *IGNORE LIST*\n\n\n✅ No chats are ignored\n🤖 Bot is active everywhere\n");
  }
  const _0x2492a3 = _0x1270f8.map((_0x3102d2, _0x52d9c1) => _0x52d9c1 + 1 + ". `" + _0x3102d2 + "`").join("\n");
  await _0x33696b("\n" + ("🔇 *IGNORE LIST (" + _0x1270f8.length + ")*\n") + "\n\n" + (_0x2492a3 + "\n") + "\n_Use .remignorelist <jid> or .clearignorelist_");
};