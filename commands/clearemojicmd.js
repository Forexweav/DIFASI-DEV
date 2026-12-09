'use strict';

const {
  loadDb,
  saveDb
} = require("../lib/emojiCommand");
module.exports = async _0x15a0a7 => {
  const {
    reply: _0xe1c762,
    isSudo: _0x3fe7d1
  } = _0x15a0a7;
  if (!_0x3fe7d1) {
    return _0xe1c762("❌ Only owner/sudo!");
  }
  const _0x72d1cb = loadDb();
  const _0x326ba1 = Object.keys(_0x72d1cb).length;
  if (!_0x326ba1) {
    return _0xe1c762("📭 Nothing to clear!");
  }
  for (const _0x46f65f of Object.keys(_0x72d1cb)) {
    delete _0x72d1cb[_0x46f65f];
  }
  saveDb(_0x72d1cb);
  return _0xe1c762("✅ Cleared *" + _0x326ba1 + "* emoji command(s)!");
};