module.exports = async _0x1f4607 => {
  const {
    reply: _0x1c75ba,
    sock: _0x352f9b,
    jid: _0x553f3e,
    fromGroup: _0x4f6b0f,
    msg: _0x849664
  } = _0x1f4607;
  if (!_0x4f6b0f) {
    return _0x1c75ba("❌ This command can only be used in groups!");
  }
  try {
    const _0x5c731f = await _0x352f9b.groupMetadata(_0x553f3e);
    const _0x1bcfe0 = _0x5c731f.participants;
    const _0x1e0b7c = _0x1bcfe0.map(_0x313b77 => _0x313b77.id);
    const _0x5ef641 = _0x1bcfe0.map((_0x3bf09a, _0x1d70ca) => {
      const _0x4bc53b = _0x3bf09a.id.split("@")[0];
      const _0x37fdba = _0x3bf09a.admin === "superadmin" ? "👑" : _0x3bf09a.admin === "admin" ? "⭐" : "👤";
      return "" + _0x37fdba + " " + (_0x1d70ca + 1) + ". @" + _0x4bc53b;
    }).join("\n");
    const _0x4f2f81 = "👥 *MEMBERS LIST*\n📛 *Group:* " + _0x5c731f.subject + "\n👤 *Total:* " + _0x1bcfe0.length + "\n" + _0x5ef641 + "\n👑 Owner ⭐ Admin 👤 Member\n";
    await _0x352f9b.sendMessage(_0x553f3e, {
      text: _0x4f2f81,
      mentions: _0x1e0b7c
    }, {
      quoted: _0x849664
    });
  } catch (_0x30ba16) {
    await _0x1c75ba("❌ Failed to fetch members: " + _0x30ba16.message);
  }
};