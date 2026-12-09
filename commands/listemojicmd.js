'use strict';

const {
  loadDb
} = require("../lib/emojiCommand");
module.exports = async _0x111d9e => {
  const {
    reply: _0x11e82e
  } = _0x111d9e;
  const _0xb1d430 = loadDb();
  const _0xaf0402 = Object.entries(_0xb1d430);
  if (!_0xaf0402.length) {
    return _0x11e82e("📭 No emoji commands set!\n\nUse `.emojicmd set <emoji> <command>`");
  }
  let _0x2989a6 = "🎭 *Emoji Commands*\n\n";
  _0xaf0402.forEach(([_0x46584b, _0x3d5acf]) => {
    _0x2989a6 += _0x46584b + " → *" + _0x3d5acf + "*\n";
  });
  return _0x11e82e(_0x2989a6);
};