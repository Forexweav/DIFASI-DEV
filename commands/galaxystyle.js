const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x178991 => {
  const {
    args: _0x1ee3d5,
    reply: _0x3c5463
  } = _0x178991;
  const _0x30e152 = _0x1ee3d5.join(" ").trim();
  if (!_0x30e152) {
    return _0x3c5463("❌ Please provide text!\n\nExample: .galaxystyle DIFASI BOT");
  }
  if (_0x30e152.length > 60) {
    return _0x3c5463("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x178991, "galaxystyle", _0x30e152);
};