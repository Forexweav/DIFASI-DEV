'use strict';

module.exports = async _0x47ff7d => {
  const {
    sock: _0x5c5dea,
    jid: _0x566b06,
    fromGroup: _0x6090ce,
    reply: _0x2441f2
  } = _0x47ff7d;
  if (!_0x6090ce && !_0x566b06.endsWith("@g.us")) {
    return _0x2441f2("❌ This command can only be used in groups");
  }
  try {
    const _0x198a97 = await _0x5c5dea.groupMetadata(_0x566b06);
    const _0x13a0b5 = _0x198a97.desc;
    if (!_0x13a0b5 || _0x13a0b5.trim() === "") {
      return _0x2441f2("No description set");
    }
    return _0x2441f2(_0x13a0b5);
  } catch (_0x536a4b) {
    return _0x2441f2("❌ Failed to get group description");
  }
};