const {
  clearDMBan
} = require("../lib/authStore");
module.exports = async _0x1a8b0a => {
  const {
    reply: _0x5f1359,
    isOwner: _0x4de559,
    isSudo: _0x231acd
  } = _0x1a8b0a;
  if (!_0x4de559 && !_0x231acd) {
    return _0x5f1359("❌ *owner and sudo!*");
  }
  clearDMBan();
  await _0x5f1359("🔨 *DM BANS CLEARED*\n✅ All DM bans lifted\n");
};