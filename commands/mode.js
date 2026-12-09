const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5753c4 => {
  const {
    reply: _0x444776,
    isSudo: _0x31a2a8,
    args: _0x1a2919,
    prefix: _0x123a2f,
    command: _0x114500
  } = _0x5753c4;
  if (!_0x31a2a8) {
    return _0x444776("❌ *Access Denied:* Only Sudo/Owner can change bot modes.");
  }
  const _0x4dcaf6 = _0x1a2919[0]?.toLowerCase();
  if (!_0x4dcaf6 || !["public", "private", "groups", "inbox"].includes(_0x4dcaf6)) {
    return _0x444776("⚙️ *MODE SWITCH*\n📥 *" + _0x123a2f + _0x114500 + " inbox*\n👥 *" + _0x123a2f + _0x114500 + " groups*\n🔓 *" + _0x123a2f + _0x114500 + " public*\n🔒 *" + _0x123a2f + _0x114500 + " private*\n> Current Mode: *" + (config.mode || defaults.mode || "public") + "*");
  }
  config.mode = _0x4dcaf6;
  let _0x3056f1 = "⚙️";
  let _0x44f207 = "";
  switch (_0x4dcaf6) {
    case "public":
      _0x3056f1 = "🔓";
      _0x44f207 = "Bot is now *Global*. Everyone can use commands.";
      break;
    case "private":
      _0x3056f1 = "🔒";
      _0x44f207 = "Bot is now *Personal*. Only Sudo/Owner can use commands.";
      break;
    case "groups":
      _0x3056f1 = "👥";
      _0x44f207 = "Bot will now respond to *Groups only*.";
      break;
    case "inbox":
      _0x3056f1 = "📥";
      _0x44f207 = "Bot will now respond to *DMs/Inbox only*.";
      break;
  }
  await _0x444776("" + _0x3056f1 + " *MODE UPDATED*\n🏷️ *New Status:* " + _0x4dcaf6.toUpperCase() + "\n✨ " + _0x44f207 + "\n> *_DIFASI BOT is on fire 🔥_*");
};