const config = require("../config");
module.exports = async _0xd21b7a => {
  const {
    reply: _0x61b0a1,
    args: _0x4089f5,
    isSudo: _0xfa9c1
  } = _0xd21b7a;
  if (!_0xfa9c1) {
    return _0x61b0a1("❌ Only sudo/owner can use this command!");
  }
  const _0x511e2c = _0x4089f5[0]?.toLowerCase();
  if (!_0x511e2c || !["on", "off"].includes(_0x511e2c)) {
    return _0x61b0a1("👁️ *AUTO VIEW STATUS*\n❌ Usage: *.autoviewstatus on/off*\n📍 *Current:* " + (config.autoViewStatus ? "ON" : "OFF") + "\n");
  }
  config.autoViewStatus = _0x511e2c === "on";
  await _0x61b0a1("👁️ *AUTO VIEW STATUS*\n❌ Usage: *.autoviewstatus on/off*\n📍 *Current:* " + (config.autoViewStatus ? "✅ *ON* — Bot will automatically view all statuses\n" : "❌ *OFF* — Statuses will not be auto-viewed\n") + "");
};