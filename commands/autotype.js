const config = require("../config");
const defaults = require("../defaults");
const VALID = ["off", "all", "groups", "dms"];
module.exports = async _0x569085 => {
  const {
    reply: _0x59305c,
    args: _0x4a36d5,
    isSudo: _0x324320
  } = _0x569085;
  if (!_0x324320) {
    return _0x59305c("❌ Owner/sudo only!");
  }
  const _0x56a9bc = _0x4a36d5[0]?.toLowerCase();
  if (!_0x56a9bc || !VALID.includes(_0x56a9bc)) {
    const _0x993b38 = config.autoType ?? defaults.autoType ?? "off";
    return _0x59305c("⌨️ *AUTO TYPE*\n📍 *Current:* " + _0x993b38 + "\n*Usage:* .autotype <scope>\n• off    — disabled\n• all    — everywhere\n• groups — groups only\n• dms    — DMs only\n");
  }
  if (_0x56a9bc !== "off") {
    config.autoRecord = "off";
    config.autoRecordType = "off";
  }
  config.autoType = _0x56a9bc;
  await _0x59305c("⌨️ *AUTO TYPE*\n📍 *Current:* " + (_0x56a9bc === "off" ? "❌ *OFF* — Typing indicator disabled\n" : "✅ *" + _0x56a9bc.toUpperCase() + "* — Typing in " + _0x56a9bc + "\n_Auto Record + RecordType disabled_\n") + "");
};