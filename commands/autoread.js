const config = require("../config");
const defaults = require("../defaults");
const VALID = ["off", "all", "groups", "dms"];
module.exports = async _0x55a8a5 => {
  const {
    reply: _0x4f3543,
    args: _0xffe098,
    isSudo: _0x4756a3
  } = _0x55a8a5;
  if (!_0x4756a3) {
    return _0x4f3543("❌ Owner/sudo only!");
  }
  const _0x2202a7 = _0xffe098[0]?.toLowerCase();
  if (!_0x2202a7 || !VALID.includes(_0x2202a7)) {
    const _0x21c4dc = config.autoRead ?? defaults.autoRead ?? "off";
    return _0x4f3543("👁️ *AUTO READ*\n📍 *Current:* " + _0x21c4dc + "\n*Usage:* .autoread <scope>\n• off    — disabled\n• all    — everywhere\n• groups — groups only\n• dms    — DMs only\n");
  }
  config.autoRead = _0x2202a7;
  await _0x4f3543("👁️ *AUTO READ*\n📍 *Current:* " + (_0x2202a7 === "off" ? "❌ *OFF* — Auto read disabled\n" : "✅ *" + _0x2202a7.toUpperCase() + "* — Reading in " + _0x2202a7 + "\n") + "");
};