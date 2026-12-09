const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x937c9e => {
  const {
    reply: _0x41fa94,
    args: _0x39edff,
    isSudo: _0x54f518
  } = _0x937c9e;
  if (!_0x54f518) {
    return _0x41fa94("❌This command is restricted to Owner/sudo only!");
  }
  const _0x38b5ec = _0x39edff[0]?.toLowerCase();
  if (!_0x38b5ec || !["on", "off"].includes(_0x38b5ec)) {
    const _0x238e6e = config.alwaysOnline ?? defaults.alwaysOnline ?? false;
    return _0x41fa94("🟢 *ALWAYS ONLINE*\n📍 *Current:* " + (_0x238e6e ? "ON ✅" : "OFF ❌") + "\n*Usage:* .alwaysonline on/off\n_ON  = always shows online_\n_OFF = real last seen restored_\n");
  }
  config.alwaysOnline = _0x38b5ec === "on";
  await _0x41fa94("🟢 *ALWAYS ONLINE*\n📍 *Current:* " + (config.alwaysOnline ? "✅ *ON* — Always showing online\n" : "❌ *OFF* — Real last seen restored\n_Restart to fully apply last seen_\n") + "");
};