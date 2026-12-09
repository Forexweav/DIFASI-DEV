const {
  getGroupSettings,
  isBotAdmin
} = require("../lib/utils");
const tog = _0x21bde2 => _0x21bde2 ? "✅ ON" : "❌ OFF";
module.exports = async _0x4d39ce => {
  const {
    sock: _0x5c2d39,
    reply: _0x44d769,
    jid: _0x56523c,
    fromGroup: _0x5484de
  } = _0x4d39ce;
  if (!_0x5484de) {
    return _0x44d769("❌ This command must be used inside a group!");
  }
  let _0x231876 = _0x56523c;
  try {
    const _0x22689d = await _0x5c2d39.groupMetadata(_0x56523c);
    _0x231876 = _0x22689d.subject || _0x231876;
  } catch (_0x545973) {}
  let _0x5ea69a = "❌";
  try {
    _0x5ea69a = (await isBotAdmin(_0x5c2d39, _0x56523c)) ? "✅ Admin" : "❌ Not Admin";
  } catch (_0x5d3896) {}
  const _0x2b04d0 = getGroupSettings(_0x56523c) || {};
  const _0x31948b = ["• Anti Link:          " + tog(_0x2b04d0.antilink) + (_0x2b04d0.antilinkAction ? " — " + _0x2b04d0.antilinkAction.toUpperCase() : ""), "• Anti Media:         " + tog(_0x2b04d0.antimedia) + (_0x2b04d0.antimediaAction ? " — " + _0x2b04d0.antimediaAction.toUpperCase() : ""), "• Anti Sticker:       " + tog(_0x2b04d0.antisticker) + (_0x2b04d0.antistickerAction ? " — " + _0x2b04d0.antistickerAction.toUpperCase() : ""), "• Anti Badword:       " + tog(_0x2b04d0.antibadword) + (_0x2b04d0.antibadwordAction ? " — " + _0x2b04d0.antibadwordAction.toUpperCase() : ""), "• Anti Group Mention: " + tog(_0x2b04d0.antigroupmention) + (_0x2b04d0.antigroupmentionAction ? " — " + _0x2b04d0.antigroupmentionAction.toUpperCase() : ""), "• Welcome:            " + tog(_0x2b04d0.welcome) + (_0x2b04d0.welcomeMsg ? " — custom ✅" : ""), "• Goodbye:            " + tog(_0x2b04d0.goodbye) + (_0x2b04d0.goodbyeMsg ? " — custom ✅" : "")];
  await _0x44d769("🏷️ *GROUP SETTINGS*\n📛 *Name:* " + _0x231876 + "\n🛡️ *Bot Admin:* " + _0x5ea69a + "\n⚙️ *Settings:*\n" + _0x31948b.join("\n") + "\n");
};