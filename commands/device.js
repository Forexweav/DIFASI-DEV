const os = require("os");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x275d44 => {
  const {
    reply: _0x6a0b8e,
    sock: _0x2380ce
  } = _0x275d44;
  const _0x20abe6 = _0x2380ce.user?.id || "Unknown";
  const _0x28adb4 = _0x2380ce.user?.name || config.botName || defaults.botName;
  const _0x378bcd = os.platform();
  const _0x34ed51 = os.arch();
  const _0x1a5a6a = process.version;
  const _0x5bff25 = require("@whiskeysockets/baileys/package.json").version;
  await _0x6a0b8e("📱 *DEVICE INFO*\n🤖 *Bot Name:* " + _0x28adb4 + "\n📞 *Bot JID:* " + _0x20abe6 + "\n🖥️ *Runtime*\n• OS: " + _0x378bcd + " (" + _0x34ed51 + ")\n• Node.js: " + _0x1a5a6a + "\n• Baileys: v" + _0x5bff25 + "\n🌐 *Browser Tag:* DIFASI BOT — Chrome\n");
};