const {
  clearIgnore
} = require("../lib/ignoreStore");
module.exports = async _0x226b70 => {
  const {
    reply: _0x4f5e00,
    isSudo: _0x46e50b
  } = _0x226b70;
  if (!_0x46e50b) {
    return _0x4f5e00("❌ Owner/sudo only!");
  }
  clearIgnore();
  await _0x4f5e00("\n🔊 *IGNORE LIST CLEARED*\n\n\n✅ All chats restored\n🤖 Bot is fully active everywhere\n");
};