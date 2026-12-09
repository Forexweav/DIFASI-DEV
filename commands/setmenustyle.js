const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const CONFIG_FILE = path.join(__dirname, "..", "data", "config.json");
function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) {
    return {
      ...defaults
    };
  }
  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
}
function saveConfig(_0x38a03b) {
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(_0x38a03b, null, 2));
}
module.exports = async _0x6548e3 => {
  const {
    reply: _0x4bf0d7,
    isSudo: _0x5984e4,
    args: _0x147d58
  } = _0x6548e3;
  if (!_0x5984e4) {
    return _0x4bf0d7("❌ Only owner/sudo can use this command!");
  }
  const _0x434d69 = parseInt(_0x147d58[0]);
  if (!_0x434d69 || _0x434d69 < 1 || _0x434d69 > 7) {
    return _0x4bf0d7("❌ Please provide a style number between 1 and 7.\nExample:.setmenustyle 3 \n*Available Styles💡*\n1-Photo Menu (native) 🌠\n2-Text Only Menu 💬\n3-Payment Menu 🪪\n4-Parchment Scroll 📜 \n5-Faded Menu 🫥 \n6-Zip Menu 📂\n7-Video Menu 📺");
  }
  const _0x5248cc = config.menuStyle;
  config.menuStyle = _0x434d69;
  const _0x18a52a = loadConfig();
  _0x18a52a.menuStyle = _0x434d69;
  saveConfig(_0x18a52a);
  return _0x4bf0d7("✅ Menu style updated\n*From:* " + _0x5248cc + " → *To:* " + _0x434d69);
};