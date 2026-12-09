'use strict';

module.exports = async _0x1cf160 => {
  const {
    sock: _0x5a5712,
    jid: _0x44bfe1,
    fromGroup: _0x25bd17,
    reply: _0x53cc7d
  } = _0x1cf160;
  if (!_0x25bd17 && !_0x44bfe1.endsWith("@g.us")) {
    return _0x53cc7d("❌ This command can only be used in groups");
  }
  try {
    const _0x40902b = await _0x5a5712.groupMetadata(_0x44bfe1);
    const _0xac55a9 = _0x40902b.desc;
    if (!_0xac55a9 || _0xac55a9.trim() === "") {
      return _0x53cc7d("No description set");
    }
    return _0x53cc7d(_0xac55a9);
  } catch (_0x3cf660) {
    return _0x53cc7d("❌ Failed to get group description");
  }
};