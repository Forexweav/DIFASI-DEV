const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x4ffa64 => {
  const {
    args: _0x40cba6,
    reply: _0x499b4e
  } = _0x4ffa64;
  const _0x16f942 = _0x40cba6.join(" ").trim();
  if (!_0x16f942) {
    return _0x499b4e("❌ Please provide text!\n\nExample: .glitchtext DIFASI BOT");
  }
  if (_0x16f942.length > 60) {
    return _0x499b4e("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x4ffa64, "glitchtext", _0x16f942);
};