'use strict';

const {
  fetchAnimu
} = require("./animu");
module.exports = function makeAnimuCommand(_0x2390cf, _0x3d0762) {
  return async _0x23463a => {
    const {
      sock: _0x25585e,
      msg: _0xc781d,
      jid: _0x3cd042,
      reply: _0x412b4f,
      react: _0x5ac62f
    } = _0x23463a;
    await _0x5ac62f(_0x3d0762);
    try {
      const _0x2e88ee = await fetchAnimu(_0x2390cf);
      if (_0x2e88ee.type === "sticker") {
        await _0x25585e.sendMessage(_0x3cd042, {
          sticker: _0x2e88ee.buffer
        }, {
          quoted: _0xc781d
        });
      } else if (_0x2e88ee.type === "text") {
        await _0x25585e.sendMessage(_0x3cd042, {
          text: _0x2e88ee.text
        }, {
          quoted: _0xc781d
        });
      }
      setTimeout(() => {
        _0x25585e.sendMessage(_0x3cd042, {
          react: {
            text: "",
            key: _0xc781d.key
          }
        }).catch(() => {});
      }, 3000);
    } catch (_0x269942) {
      console.error("[ANIMU_" + _0x2390cf.toUpperCase() + "]", _0x269942.message);
      await _0x5ac62f("❌");
      return _0x412b4f("❌ Failed to fetch " + _0x2390cf + ".");
    }
  };
};