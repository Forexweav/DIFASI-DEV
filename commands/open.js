module.exports = async _0x462f57 => {
  const {
    sock: _0x580e6c,
    jid: _0x16ffd1,
    reply: _0x4e7bb1,
    fromGroup: _0x3960ae,
    isSudo: _0x5d6728,
    senderNum: _0x517f2a
  } = _0x462f57;
  if (!_0x3960ae) {
    return _0x4e7bb1("❌ _Command supports Use in a group!_");
  }
  const _0x351932 = await _0x580e6c.groupMetadata(_0x16ffd1).catch(() => null);
  const _0xd24be2 = _0x351932?.participants?.find(_0x3357f4 => _0x3357f4.id.includes(_0x517f2a))?.admin;
  if (!_0x5d6728 && !_0xd24be2) {
    return _0x4e7bb1("❌ _Command For Admins only!_");
  }
  try {
    await _0x580e6c.groupSettingUpdate(_0x16ffd1, "not_announcement");
    await _0x4e7bb1("🔓 _Group opened! Members can now send messages._");
  } catch (_0x4880eb) {
    await _0x4e7bb1("❌ Failed: " + _0x4880eb.message);
  }
};