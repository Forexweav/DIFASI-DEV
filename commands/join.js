module.exports = async _0x57b2bf => {
  const {
    sock: _0x1ce247,
    reply: _0x25c074,
    args: _0x4153aa,
    isSudo: _0x4e4d17
  } = _0x57b2bf;
  if (!_0x4e4d17) {
    return _0x25c074("❌ Command Restricted to Owner/sudo only!");
  }
  const _0x10ba54 = _0x4153aa[0];
  if (!_0x10ba54) {
    return _0x25c074("❌ _Usage: .join <invite link>_");
  }
  const _0x401ee9 = _0x10ba54.includes("chat.whatsapp.com/") ? _0x10ba54.split("chat.whatsapp.com/")[1]?.trim() : _0x10ba54.trim();
  if (!_0x401ee9) {
    return _0x25c074("❌This link is Invalid or was reset ,try again with a new one instead!");
  }
  try {
    await _0x1ce247.groupAcceptInvite(_0x401ee9);
    await _0x25c074("✅ _Group joined  successfully!_");
  } catch (_0x3f2c76) {
    await _0x25c074("❌ Join Failed: " + _0x3f2c76.message);
  }
};