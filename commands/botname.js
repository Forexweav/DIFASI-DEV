const config = require("../config");
module.exports = async _0x3cc407 => {
  const {
    reply: _0x556412,
    args: _0x3b58d7,
    isSudo: _0x2abb2e
  } = _0x3cc407;
  if (!_0x2abb2e) {
    return _0x556412("❌ Only sudo/owner can use this command!");
  }
  const _0x5b9237 = _0x3b58d7.join(" ").trim();
  if (!_0x5b9237) {
    return _0x556412("❌ Provide a new bot name!\n_Example: .botname DIFASI BOT_");
  }
  if (_0x5b9237.length > 30) {
    return _0x556412("❌ Name too long! Maximum 30 characters.");
  }
  const _0x33255d = config.botName;
  config.botName = _0x5b9237;
  await _0x556412("🤖 *BOT NAME UPDATED*\n📝 *Old:* " + _0x33255d + "\n✅ *New:* " + _0x5b9237);
};