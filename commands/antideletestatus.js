const fs = require("fs");
const path = require("path");
const config = require("../config");
const CONFIG_FILE = path.join(__dirname, "..", "data", "config.json");
module.exports = async _0x5ee14e => {
  const {
    reply: _0x12d368,
    args: _0x1c84f7,
    isSudo: _0x47a821
  } = _0x5ee14e;
  if (!_0x47a821) {
    return _0x12d368("❌ Command for Owner/sudo only!");
  }
  const _0x3fb0a6 = _0x1c84f7[0]?.toLowerCase();
  if (!_0x3fb0a6 || !["on", "off"].includes(_0x3fb0a6)) {
    const _0x377f90 = config.antideleteStatus ? "ON" : "OFF";
    return _0x12d368("🛡️ *Status Antidelete*\nUsage: .antideletestatus on/off\n" + ("📍 Current: " + _0x377f90));
  }
  config.antideleteStatus = _0x3fb0a6 === "on";
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
  } catch (_0x39d7a4) {
    return _0x12d368("❌ Failed to save config: " + _0x39d7a4.message);
  }
  const _0x3a77ef = config.antideleteStatus ? "ON ✅" : "OFF ❌";
  return _0x12d368("🛡️ *Status Antidelete* is now *" + _0x3a77ef + "*");
};