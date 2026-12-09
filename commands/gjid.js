'use strict';

module.exports = async _0x15a56a => {
  const {
    jid: _0x404875,
    fromGroup: _0x29ac02,
    reply: _0x34cec8
  } = _0x15a56a;
  if (!_0x29ac02 && !_0x404875.endsWith("@g.us")) {
    return _0x34cec8("❌ This command can only be used in groups");
  }
  return _0x34cec8(_0x404875);
};