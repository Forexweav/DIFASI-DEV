module.exports = async _0xa1ccdb => {
  const {
    sock: _0xb39dd9,
    jid: _0x20ac06,
    reply: _0x50069f,
    isSudo: _0x35e227,
    fromGroup: _0xba5595
  } = _0xa1ccdb;
  if (!_0x35e227) {
    return _0x50069f("❌ Command restricted to Owner/sudo only!");
  }
  if (!_0xba5595) {
    return _0x50069f("❌ Command Usage in a group!");
  }
  await _0x50069f("👋 _Good byee ,It was nice being here ..._");
  await _0xb39dd9.groupLeave(_0x20ac06);
};