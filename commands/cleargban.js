const {
  clearGBan
} = require("../lib/authStore");
module.exports = async _0x4f528f => {
  const {
    reply: _0x5d3ce2,
    isOwner: _0x52d329,
    isSudo: _0x3d9c83
  } = _0x4f528f;
  if (!_0x52d329 && !_0x3d9c83) {
    return _0x5d3ce2("❌ *owner and sudo!*");
  }
  clearGBan();
  await _0x5d3ce2("🔨 *GROUP BANS CLEARED*\n✅ All group bans lifted\n");
};