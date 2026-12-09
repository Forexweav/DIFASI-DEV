const config = require("../config");
module.exports = async _0x426f43 => {
  const {
    reply: _0x1020da,
    args: _0x89b185,
    isSudo: _0x35340f
  } = _0x426f43;
  if (!_0x35340f) {
    return _0x1020da("❌ Only sudo/owner can use this command!");
  }
  const _0x3056cc = _0x89b185.join(" ").trim();
  if (!_0x3056cc) {
    return _0x1020da("❌ Provide a new bot name!\n_Example: .setbotname DIFASI BOT_");
  }
  if (_0x3056cc.length > 30) {
    return _0x1020da("❌ Name too long! Maximum 30 characters.");
  }
  const _0x537fc0 = config.botName;
  config.botName = _0x3056cc;
  await _0x1020da("🤖 *BOT NAME UPDATED*\n📝 *Old:* " + _0x537fc0 + "\n✅ *New:* " + _0x3056cc);
};