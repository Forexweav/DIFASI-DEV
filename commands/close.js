module.exports = async _0x2fb2a8 => {
  const {
    sock: _0x204fac,
    jid: _0x36db85,
    reply: _0x4fcc65,
    fromGroup: _0x5c8699,
    isSudo: _0x488a26,
    senderNum: _0x1e5c02
  } = _0x2fb2a8;
  if (!_0x5c8699) {
    return _0x4fcc65("❌ _Command Supports Use in a group!_");
  }
  const _0x54cfa2 = await _0x204fac.groupMetadata(_0x36db85).catch(() => null);
  const _0x1d93ea = _0x54cfa2?.participants?.find(_0x2108f1 => _0x2108f1.id.includes(_0x1e5c02))?.admin;
  if (!_0x488a26 && !_0x1d93ea) {
    return _0x4fcc65("❌ _For Admins only!_");
  }
  try {
    await _0x204fac.groupSettingUpdate(_0x36db85, "announcement");
    await _0x4fcc65("🔒 _Group closed! Only admins can send messages._");
  } catch (_0x7e9591) {
    await _0x4fcc65("❌ Failed: " + _0x7e9591.message);
  }
};