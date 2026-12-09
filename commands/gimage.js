'use strict';

const gis = require("g-i-s");
module.exports = async _0x1a74e8 => {
  const {
    sock: _0x524032,
    msg: _0x28368b,
    jid: _0x4b5384,
    args: _0x4382ea,
    reply: _0x5906ae,
    react: _0x10824f,
    prefix: _0x2c0cd6,
    command: _0x1d5132
  } = _0x1a74e8;
  const _0x362ffd = _0x2c0cd6 === "none" || _0x2c0cd6 === "" || _0x2c0cd6 == null ? "" : _0x2c0cd6;
  const _0x4711ac = "" + _0x362ffd + _0x1d5132;
  const _0x109e91 = _0x4382ea.join(" ");
  if (!_0x109e91) {
    return _0x5906ae("🖼️ *Image Search*\n\nUsage: `" + _0x4711ac + " <query>`");
  }
  await _0x10824f("🔍");
  gis(_0x109e91, (_0x4d0cfc, _0x51f1bf) => {
    if (_0x4d0cfc || !_0x51f1bf || _0x51f1bf.length === 0) {
      _0x10824f("❌");
      return _0x5906ae("❌ No images found for that search.");
    }
    const _0xcfe574 = _0x51f1bf[0].url;
    const _0x32aa4c = _0x51f1bf[0].width;
    const _0x309f31 = _0x51f1bf[0].height;
    _0x524032.sendMessage(_0x4b5384, {
      image: {
        url: _0xcfe574
      },
      caption: "🖼️ *Result for:* " + _0x109e91 + "\n📐 *Size:* " + _0x32aa4c + "x" + _0x309f31
    }, {
      quoted: _0x28368b
    }).then(() => _0x10824f("✅")).catch(() => {
      _0x10824f("❌");
      _0x5906ae("❌ Failed to download the image.");
    });
  });
};