const config = require("../config");
const defaults = require("../defaults");
const tog = _0xba0546 => _0xba0546 ? "✅ ON" : "❌ OFF";
const scopeDisplay = _0x48659e => {
  if (!_0x48659e || _0x48659e === "off" || _0x48659e === false) {
    return "❌ OFF";
  }
  if (_0x48659e === true || _0x48659e === "all") {
    return "✅ ALL";
  }
  if (_0x48659e === "groups") {
    return "👥 GROUPS";
  }
  if (_0x48659e === "dms") {
    return "💬 DMS";
  }
  return String(_0x48659e).toUpperCase();
};
const presenceMode = () => {
  const _0x1d6484 = config.autoRecordType ?? defaults.autoRecordType ?? "off";
  const _0x30429c = config.autoRecord ?? defaults.autoRecord ?? "off";
  const _0x7b5a8f = config.autoType ?? defaults.autoType ?? "off";
  if (_0x1d6484 && _0x1d6484 !== "off" && _0x1d6484 !== false) {
    return "🔀 RecordType — " + scopeDisplay(_0x1d6484);
  }
  if (_0x30429c && _0x30429c !== "off" && _0x30429c !== false) {
    return "🎙️ Record — " + scopeDisplay(_0x30429c);
  }
  if (_0x7b5a8f && _0x7b5a8f !== "off" && _0x7b5a8f !== false) {
    return "⌨️ Type — " + scopeDisplay(_0x7b5a8f);
  }
  return "❌ OFF";
};
module.exports = async _0x4939ce => {
  const {
    reply: _0x4746d3
  } = _0x4939ce;
  const _0x248c36 = config.prefix || defaults.prefix;
  const _0x389842 = config.botName || defaults.botName;
  const _0x256a46 = config.autoReactCustom ?? defaults.autoReactCustom ?? [];
  const _0x299a2a = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
  await _0x4746d3("⚙️ *BOT STATUS*\n🤖 *Name:* " + _0x389842 + "\n📡 *Mode:* " + (config.mode || defaults.mode).toUpperCase() + "\n🔑 *Prefix:* " + _0x248c36 + "\n🌐 *Online:* " + (config.alwaysOnline ?? defaults.alwaysOnline ? "✅ Always Online" : "⏱️ Real Last Seen") + "\n📖 *Auto Read:*        " + scopeDisplay(config.autoRead ?? defaults.autoRead) + "\n❤️ *Auto React:*       " + scopeDisplay(config.autoReact ?? defaults.autoReact) + "\n" + (_0x256a46.length ? "🎨 *React Custom:*     " + _0x256a46.join(" ") + "\n" : "") + "🎭 *Presence Flex:*    " + presenceMode() + "\n👁️ *View Status:*      " + tog(config.autoViewStatus ?? defaults.autoViewStatus) + "\n❤️ *React Status:*     " + tog(config.autoReactStatus ?? defaults.autoReactStatus) + "\n💾 *Save Status:*      " + (_0x299a2a === "off" ? "❌ OFF" : "✅ " + _0x299a2a.toUpperCase()) + "\n🤖 *Chatbot:*          " + tog(config.chatbot ?? defaults.chatbot) + "\n📵 *Anti Call:*        " + tog(config.anticall ?? defaults.anticall) + "\n🛡️ *Privacy*\n• Anti Delete:         " + tog(config.antidelete ?? defaults.antidelete) + "\n• Anti Delete Status:  " + tog(config.antideleteStatus ?? defaults.antideleteStatus) + "\n• Anti Edit:           " + tog(config.antiedit ?? defaults.antiedit) + "\n😀 *Status Emojis:* " + (config.statusEmojis || defaults.statusEmojis).join(" ") + "\n");
};