const {
  getMessage,
  formatMessage
} = require("../lib/anticallhelper");
module.exports = async _0x3618e4 => {
  const {
    reply: _0x5f5898,
    isSudo: _0x2b8ce7,
    sock: _0x4ab2c0,
    sender: _0x4b384b
  } = _0x3618e4;
  if (!_0x2b8ce7) {
    return _0x5f5898("❌ *ACCESS DENIED*\n🔒 Owner/Sudo only command.\n");
  }
  const _0x13d71 = _0x3618e4.args[0]?.toLowerCase() || "voice";
  if (!["voice", "video"].includes(_0x13d71)) {
    return _0x5f5898("❌ *INVALID TYPE*\nUse: voice or video\nExample: .anticalltest video\n");
  }
  const _0x14d383 = getMessage();
  const _0x3069e1 = _0x4ab2c0.user?.name || "DIFASI BOT";
  const _0x23bc3e = formatMessage(_0x14d383, {
    caller: _0x4b384b.split("@")[0],
    me: _0x3069e1,
    calltype: _0x13d71,
    time: new Date().toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      hour12: true
    })
  });
  return _0x5f5898("🧪 *ANTI-CALL TEST*\n" + ("📞 *Test Type:* " + _0x13d71.toUpperCase() + "\n") + ("👤 *Simulated Caller:* @" + _0x4b384b.split("@")[0] + "\n") + "💬 *Message Preview:*\n" + _0x23bc3e + "\n");
};