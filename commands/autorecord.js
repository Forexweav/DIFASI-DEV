const config = require("../config");
const defaults = require("../defaults");
const VALID = ["off", "all", "groups", "dms"];
module.exports = async _0x451a1a => {
  const {
    reply: _0x4eceee,
    args: _0x517b33,
    isSudo: _0x245348
  } = _0x451a1a;
  if (!_0x245348) {
    return _0x4eceee("❌ Owner/sudo only!");
  }
  const _0x19fcf4 = _0x517b33[0]?.toLowerCase();
  if (!_0x19fcf4 || !VALID.includes(_0x19fcf4)) {
    const _0x5251e5 = config.autoRecord ?? defaults.autoRecord ?? "off";
    return _0x4eceee("🎙️ *AUTO RECORD*\n📍 *Current:* " + _0x5251e5 + "\n*Usage:* .autorecord <scope>\n• off    — disabled\n• all    — everywhere\n• groups — groups only\n• dms    — DMs only\n");
  }
  if (_0x19fcf4 !== "off") {
    config.autoType = "off";
    config.autoRecordType = "off";
  }
  config.autoRecord = _0x19fcf4;
  await _0x4eceee("🎙️ *AUTO RECORD*\n📍 *Current:* " + (_0x19fcf4 === "off" ? "❌ *OFF* — Recording indicator disabled\n" : "✅ *" + _0x19fcf4.toUpperCase() + "* — Recording in " + _0x19fcf4 + "\n_Auto Type + RecordType disabled_\n") + "");
};