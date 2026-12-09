const {
  getGroupSettings,
  getGroupMetaCached
} = require("../lib/utils");
module.exports = async _0x4e7f47 => {
  const {
    reply: _0x39665f,
    sock: _0x1e50b2,
    jid: _0x493bad,
    fromGroup: _0x51741c
  } = _0x4e7f47;
  if (!_0x51741c) {
    return _0x39665f("❌ This command can only be used inside a group.");
  }
  const _0x39cc0c = getGroupSettings(_0x493bad) || {};
  let _0x5e55bc = "Unknown Group";
  try {
    const _0x3f0a15 = await getGroupMetaCached(_0x1e50b2, _0x493bad);
    if (_0x3f0a15 && _0x3f0a15.subject) {
      _0x5e55bc = _0x3f0a15.subject;
    }
  } catch (_0x2ee5f8) {}
  const _0x4c495a = _0x25f2c8 => {
    const _0x3083c1 = _0x39cc0c[_0x25f2c8] === true;
    if (!_0x3083c1) {
      return "❌ OFF";
    }
    const _0x3fd5eb = _0x39cc0c[_0x25f2c8 + "Action"];
    if (_0x3fd5eb) {
      return "✅ ON (" + _0x3fd5eb.toUpperCase() + ")";
    }
    return "✅ ON";
  };
  const _0x5e4bc2 = (_0x485443, _0x5ddc5f = 18) => _0x485443.padEnd(_0x5ddc5f, " ");
  const _0xca24fe = "⚙️ *GROUP SETTINGS* 🏘️\n" + ("📌 *Group:* " + _0x5e55bc + "\n\n") + "🔗 *LINKS & INVITES*\n" + ("┃ " + _0x5e4bc2("Anti Link") + ": " + _0x4c495a("antilink") + "\n") + ("┃ " + _0x5e4bc2("Anti GroupLink") + ": " + _0x4c495a("antilinkgc") + "\n") + ("┃ " + _0x5e4bc2("Anti Channel") + ": " + _0x4c495a("antichannel") + "\n\n") + "🖼️ *MEDIA & FILES*\n" + ("┃ " + _0x5e4bc2("Anti Sticker") + ": " + _0x4c495a("antisticker") + "\n") + ("┃ " + _0x5e4bc2("Anti Photo") + ": " + _0x4c495a("antiphoto") + "\n") + ("┃ " + _0x5e4bc2("Anti Video") + ": " + _0x4c495a("antivideo") + "\n") + ("┃ " + _0x5e4bc2("Anti Document") + ": " + _0x4c495a("antidocument") + "\n") + ("┃ " + _0x5e4bc2("Anti GIF") + ": " + _0x4c495a("antigif") + "\n") + ("┃ " + _0x5e4bc2("Anti VoiceNote") + ": " + _0x4c495a("antivn") + "\n") + ("┃ " + _0x5e4bc2("Anti Location") + ": " + _0x4c495a("antilocation") + "\n") + ("┃ " + _0x5e4bc2("Anti Media (All)") + ": " + _0x4c495a("antimedia") + "\n\n") + "💬 *TEXT & MENTIONS*\n" + ("┃ " + _0x5e4bc2("Anti Badword") + ": " + _0x4c495a("antibadword") + "\n") + ("┃ " + _0x5e4bc2("Anti Word") + ": " + _0x4c495a("antiword") + "\n") + ("┃ " + _0x5e4bc2("Anti TagAdmin") + ": " + _0x4c495a("antitagadmin") + "\n") + ("┃ " + _0x5e4bc2("Anti TagMember") + ": " + _0x4c495a("antitagmem") + "\n") + ("┃ " + _0x5e4bc2("Anti GroupStatus") + ": " + _0x4c495a("antigroupstatus") + "\n") + ("┃ " + _0x5e4bc2("Anti GroupMention") + ": " + _0x4c495a("antigroupmention") + "\n") + ("┃ " + _0x5e4bc2("Anti Spam") + ": " + _0x4c495a("antispam") + "\n\n") + "🛡️ *SECURITY*\n" + ("┃ " + _0x5e4bc2("Anti Bot") + ": " + _0x4c495a("antibot") + "\n") + ("┃ " + _0x5e4bc2("Anti Forward") + ": " + _0x4c495a("antiforward") + "\n") + ("┃ " + _0x5e4bc2("Anti Contact") + ": " + _0x4c495a("anticontact") + "\n\n") + "👋 *GREETINGS*\n" + ("┃ " + _0x5e4bc2("Welcome") + ": " + _0x4c495a("welcome") + "\n") + ("┃ " + _0x5e4bc2("Goodbye") + ": " + _0x4c495a("goodbye") + "\n\n") + "> _DIFASI BOT_";
  return _0x39665f(_0xca24fe);
};