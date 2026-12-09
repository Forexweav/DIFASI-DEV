const config = require("../config");
const defaults = require("../defaults");
const VALID = ["off", "all", "groups", "dms"];
module.exports = async _0x57a418 => {
  const {
    reply: _0x783f4d,
    args: _0x10defc,
    isSudo: _0x158ee2
  } = _0x57a418;
  if (!_0x158ee2) {
    return _0x783f4d("❌ Owner/sudo only!");
  }
  const _0x2f8690 = _0x10defc[0]?.toLowerCase();
  if (!_0x2f8690 || !VALID.includes(_0x2f8690)) {
    const _0x4500fb = config.autoRecordType ?? defaults.autoRecordType ?? "off";
    return _0x783f4d("🎭 *AUTO RECORD TYPE*\n📍 *Current:* " + _0x4500fb + "\n*Usage:* .autorecordtype <scope>\n• off    — disabled\n• all    — everywhere\n• groups — groups only\n• dms    — DMs only\n_Alternates record + type randomly_\n");
  }
  if (_0x2f8690 !== "off") {
    config.autoType = "off";
    config.autoRecord = "off";
  }
  config.autoRecordType = _0x2f8690;
  await _0x783f4d("🎭 *AUTO RECORD TYPE*\n📍 *Current:* " + (_0x2f8690 === "off" ? "❌ *OFF* — Record+Type flex disabled\n" : "✅ *" + _0x2f8690.toUpperCase() + "* — Flex in " + _0x2f8690 + "\n_Auto Type + Auto Record disabled_\n") + "");
};