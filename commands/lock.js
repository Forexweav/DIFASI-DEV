module.exports = async _0x35e563 => {
  const {
    sock: _0x3751e0,
    jid: _0x3fa054,
    reply: _0x1cf098,
    fromGroup: _0x36f732,
    isSudo: _0x4b88fa,
    senderNum: _0x3fbf93
  } = _0x35e563;
  if (!_0x36f732) {
    return _0x1cf098("❌ _Command Supports Use in a group!_");
  }
  const _0x111cbc = await _0x3751e0.groupMetadata(_0x3fa054).catch(() => null);
  const _0x52f70b = _0x111cbc?.participants?.find(_0x52f6c6 => _0x52f6c6.id.includes(_0x3fbf93))?.admin;
  if (!_0x4b88fa && !_0x52f70b) {
    return _0x1cf098("❌ _For Admins only!_");
  }
  try {
    await _0x3751e0.groupSettingUpdate(_0x3fa054, "announcement");
    await _0x1cf098("🔒 _Group locked! Only admins can send messages._");
  } catch (_0x1a681e) {
    await _0x1cf098("❌ Failed: " + _0x1a681e.message);
  }
};