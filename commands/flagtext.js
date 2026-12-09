const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x1c4cba => {
  const {
    args: _0x4fc0d2,
    reply: _0xf772f8
  } = _0x1c4cba;
  const _0x9055f8 = _0x4fc0d2.join(" ").trim();
  if (!_0x9055f8) {
    return _0xf772f8("❌ Please provide text!\n\nExample: .flagtext DIFASI BOT");
  }
  if (_0x9055f8.length > 60) {
    return _0xf772f8("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x1c4cba, "flagtext", _0x9055f8);
};