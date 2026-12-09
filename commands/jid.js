'use strict';

module.exports = async _0x53b7e2 => {
  const {
    jid: _0x51e11d,
    fromGroup: _0x5875b1,
    reply: _0x23f89d
  } = _0x53b7e2;
  if (!_0x5875b1 && !_0x51e11d.endsWith("@g.us")) {
    return _0x23f89d("❌ This command can only be used in groups");
  }
  return _0x23f89d(_0x51e11d);
};