const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const CONFIG_FILE = path.join(__dirname, "..", "data", "config.json");
function saveConfig(_0x5ed9ee) {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(_0x5ed9ee, null, 2));
  } catch (_0xef0244) {
    console.error("[SETMENUCONTEXT] save error:", _0xef0244.message);
  }
}
module.exports = async _0x457837 => {
  const {
    reply: _0x5d3a82,
    isSudo: _0x268276,
    args: _0x208105
  } = _0x457837;
  if (!_0x268276) {
    return _0x5d3a82("❌ Only owner/sudo can use this command!");
  }
  const _0xbd63d9 = _0x208105[0]?.trim();
  if (!_0xbd63d9) {
    return _0x5d3a82("❌ Please provide a URL.\nExample: .setmenucontext https://your-link.com");
  }
  let _0x33bb1e;
  try {
    _0x33bb1e = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  } catch (_0x2ec524) {
    _0x33bb1e = {};
  }
  if (!_0x33bb1e.menuContext) {
    _0x33bb1e.menuContext = {};
  }
  _0x33bb1e.menuContext.url = _0xbd63d9;
  config.menuContext = _0x33bb1e.menuContext;
  saveConfig(_0x33bb1e);
  return _0x5d3a82("✅ *Menu ad link updated!*\n\n🔗 " + _0xbd63d9);
};