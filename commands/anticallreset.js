const {
  resetMessage,
  setMode,
  DEFAULT_CONFIG
} = require("../lib/anticallhelper");
module.exports = async _0x39af1a => {
  const {
    reply: _0x3e4cda,
    args: _0x4dcd0b,
    isSudo: _0x2e9e8b
  } = _0x39af1a;
  if (!_0x2e9e8b) {
    return _0x3e4cda("❌ *ACCESS DENIED*\n🔒 Owner/Sudo only command.\n");
  }
  const _0x596a1a = _0x4dcd0b[0]?.toLowerCase();
  if (!_0x596a1a) {
    const _0x1cd4d8 = resetMessage();
    const _0x157c86 = setMode("msg");
    if (_0x1cd4d8 && _0x157c86) {
      return _0x3e4cda("🔄 *FULL RESET*\n✅ Mode: MSG\n✅ Message: Default\n✅ Custom: Disabled\n");
    } else {
      return _0x3e4cda("❌ *RESET FAILED*\nSome settings could not be reset.\n");
    }
  }
  if (_0x596a1a === "msg" || _0x596a1a === "message") {
    const _0xee81ee = resetMessage();
    return _0x3e4cda(_0xee81ee ? "\n✅ *MESSAGE RESET*\n\nRestored to default.\n" : "\n❌ *FAILED*\n\nCould not reset.\n");
  }
  if (_0x596a1a === "mode") {
    const _0x30e1f7 = setMode("msg");
    return _0x3e4cda(_0x30e1f7 ? "\n✅ *MODE RESET*\n\nMode set to MSG.\n" : "\n❌ *FAILED*\n\nCould not reset mode.\n");
  }
  return _0x3e4cda("❌ *UNKNOWN OPTION*\nUsage: .anticallreset [msg|mode]\n(no args = reset everything)\n");
};