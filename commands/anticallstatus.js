const {
  getStatus,
  getMessage
} = require("../lib/anticallhelper");
module.exports = async _0x36c2d2 => {
  const {
    reply: _0x3b856e,
    isSudo: _0x346148
  } = _0x36c2d2;
  if (!_0x346148) {
    return _0x3b856e("❌ *ACCESS DENIED*\n🔒 Owner/Sudo only command.\n");
  }
  const _0x32be3b = getStatus();
  const _0x294093 = getMessage();
  return _0x3b856e("📊 *ANTI-CALL STATUS*\n" + ("🔘 *Enabled:* " + (_0x32be3b.enabled ? "✅ Yes" : "❌ No") + "\n") + ("🎚️ *Mode:* " + _0x32be3b.mode.toUpperCase() + "\n") + ("🔔 *Notify Owner:* " + (_0x32be3b.notifyOwner ? "✅ Yes" : "❌ No") + "\n") + ("📝 *Custom Message:* " + (_0x32be3b.useCustomMessage ? "✅ Yes" : "❌ No") + "\n") + "💬 *Current Message:*\n" + ("_" + _0x294093 + "_\n") + "🛠️ *COMMANDS:*\n• .anticallmode — Switch modes\n• .anticallmsg — Set message\n• .anticallreset — Reset defaults\n• .anticalltest — Test message\n");
};