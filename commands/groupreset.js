const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
const fs = require("fs");
const path = require("path");
module.exports = async _0x3e4559 => {
  const {
    reply: _0x44b627,
    jid: _0x2b5218,
    fromGroup: _0x1ae1f4,
    isSudo: _0x4ae5e6,
    sock: _0x3e5022
  } = _0x3e4559;
  if (!_0x1ae1f4) {
    return _0x44b627("❌ Groups only!");
  }
  if (!_0x4ae5e6) {
    return _0x44b627("❌ Owner/sudo only!");
  }
  const _0x221d83 = getGroupSettings(_0x2b5218);
  const _0x1b8507 = [];
  if (_0x221d83.antilink) {
    _0x1b8507.push("🔗 Anti Link");
  }
  if (_0x221d83.antimedia) {
    _0x1b8507.push("🖼️ Anti Media");
  }
  if (_0x221d83.antisticker) {
    _0x1b8507.push("🎭 Anti Sticker");
  }
  if (_0x221d83.antibadword) {
    _0x1b8507.push("🤬 Anti Badword");
  }
  if (_0x221d83.antigroupmention) {
    _0x1b8507.push("📢 Anti Group Mention");
  }
  if (_0x221d83.welcome) {
    _0x1b8507.push("👋 Welcome");
  }
  if (_0x221d83.goodbye) {
    _0x1b8507.push("👋 Goodbye");
  }
  saveGroupSettings(_0x2b5218, {
    antilink: false,
    antilinkAction: "warn",
    antimedia: false,
    antimediaAction: "warn",
    antisticker: false,
    antistickerAction: "warn",
    antibadword: false,
    antibadwordAction: "warn",
    antigroupmention: false,
    antigroupmentionAction: "warn",
    welcome: false,
    welcomeMsg: null,
    goodbye: false,
    goodbyeMsg: null
  });
  try {
    const _0xf9ca2b = path.join(__dirname, "..", "groupstore", _0x2b5218, "warns.json");
    if (fs.existsSync(_0xf9ca2b)) {
      fs.unlinkSync(_0xf9ca2b);
    }
  } catch (_0x5cbee2) {}
  if (!_0x1b8507.length) {
    return _0x44b627("🔄 *GROUP RESET*\nℹ️ _Nothing was ON — already clean!_\n✅ *All settings reset!*\n🗑️ *Warns cleared!*\n*Was ON:*\n");
  }
  await _0x44b627("🔄 *GROUP RESET*\nℹ️ _Nothing was ON — already clean!_\n✅ *All settings reset!*\n🗑️ *Warns cleared!*\n*Was ON:*\n" + _0x1b8507.map(_0x35da99 => "• " + _0x35da99).join("\n") + "\n");
};