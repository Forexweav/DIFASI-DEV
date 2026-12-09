const {
  getIgnoreList,
  removeIgnore
} = require("../lib/ignoreStore");
module.exports = async _0x57a112 => {
  const {
    reply: _0x17c13e,
    jid: _0x11ce7b,
    isSudo: _0x5963db,
    args: _0x1fa097
  } = _0x57a112;
  if (!_0x5963db) {
    return _0x17c13e("❌ Owner/sudo only!");
  }
  const _0x1b7aaf = _0x1fa097[0] || _0x11ce7b;
  if (!getIgnoreList().includes(_0x1b7aaf)) {
    return _0x17c13e("⚠️ _" + _0x1b7aaf + " is not in the ignore list!_");
  }
  const _0x522972 = removeIgnore(_0x1b7aaf);
  if (!_0x522972) {
    return _0x17c13e("❌ Failed to remove from ignore list.");
  }
  await _0x17c13e("✅ *" + _0x1b7aaf + "* removed from ignore list\n 🤖 Bot is active here again!\n");
};