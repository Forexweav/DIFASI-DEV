module.exports = async _0x132c4e => {
  const {
    reply: _0x3583b6,
    sock: _0xd56202,
    jid: _0x4b888f,
    fromGroup: _0xd04b3f
  } = _0x132c4e;
  if (!_0xd04b3f) {
    return _0x3583b6("❌ This command can only be used in groups!");
  }
  try {
    const _0x31c6a4 = await _0xd56202.groupMetadata(_0x4b888f);
    const _0x222d8f = _0x31c6a4.participants;
    const _0x435382 = _0x222d8f.filter(_0xb2ce29 => _0xb2ce29.admin === "admin" || _0xb2ce29.admin === "superadmin");
    const _0x43716b = _0x222d8f.find(_0x7565ed => _0x7565ed.admin === "superadmin");
    const _0x2e9467 = _0x31c6a4.creation ? new Date(_0x31c6a4.creation * 1000).toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi"
    }) : "Unknown";
    await _0x3583b6("👥 *GROUP INFO*\n📛 *Name:* " + _0x31c6a4.subject + "\n🆔 *JID:* " + _0x4b888f + "\n📝 *Description:*\n_" + (_0x31c6a4.desc || "No description set") + "_\n👑 *Owner:* +" + (_0x43716b ? _0x43716b.id.split("@")[0] : "Unknown") + "\n📅 *Created:* " + _0x2e9467 + "\n👤 *Total Members:* " + _0x222d8f.length + "\n⭐ *Admins:* " + _0x435382.length + "\n🙋 *Regular:* " + (_0x222d8f.length - _0x435382.length) + "\n🔒 *Announce:* " + (_0x31c6a4.announce ? "Yes (Admin only)" : "No") + "\n🔗 *Restrict:* " + (_0x31c6a4.restrict ? "Yes" : "No") + "\n");
  } catch (_0x183c78) {
    await _0x3583b6("❌ Failed to fetch group info: " + _0x183c78.message);
  }
};