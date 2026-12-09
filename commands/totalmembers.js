module.exports = async _0x2e352d => {
  const {
    reply: _0x137d24,
    sock: _0xea3aab,
    jid: _0x1125df,
    fromGroup: _0x8c9edb
  } = _0x2e352d;
  if (!_0x8c9edb) {
    return _0x137d24("❌ This command can only be used in groups!");
  }
  try {
    const _0x36f7c4 = await _0xea3aab.groupMetadata(_0x1125df);
    const _0x291e61 = _0x36f7c4.participants;
    const _0x4f803c = _0x291e61.filter(_0x1f9948 => _0x1f9948.admin === "admin" || _0x1f9948.admin === "superadmin");
    const _0x496185 = _0x291e61.filter(_0x15507d => _0x15507d.admin === "superadmin");
    const _0x19b81b = _0x291e61.filter(_0x368aec => !_0x368aec.admin);
    await _0x137d24("┃ 📛 *Group:* " + _0x36f7c4.subject + "\n┃\n┃ 👤 *Total Members:* " + _0x291e61.length + "\n┃ 👑 *Super Admins:* " + _0x496185.length + "\n┃ ⭐ *Admins:* " + _0x4f803c.length + "\n┃ 🙋 *Regular:* " + _0x19b81b.length + "\n╰───────────────━⊷");
  } catch (_0x5a7f8e) {
    await _0x137d24("❌ Failed to fetch group info: " + _0x5a7f8e.message);
  }
};