'use strict';

module.exports = async _0x4d56b8 => {
  const {
    jid: _0x4d15be,
    fromGroup: _0x259466,
    reply: _0x2afaed
  } = _0x4d56b8;
  if (!_0x259466 && !_0x4d15be.endsWith("@g.us")) {
    return _0x2afaed("❌ This command can only be used in groups");
  }
  return _0x2afaed(_0x4d15be);
};