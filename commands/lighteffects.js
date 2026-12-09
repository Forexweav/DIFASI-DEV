const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x35125b => {
  const {
    args: _0x845a35,
    reply: _0x4343b9
  } = _0x35125b;
  const _0x26580b = _0x845a35.join(" ").trim();
  if (!_0x26580b) {
    return _0x4343b9("❌ Please provide text!\n\nExample: .lighteffects DIFASI BOT");
  }
  if (_0x26580b.length > 60) {
    return _0x4343b9("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x35125b, "lighteffects", _0x26580b);
};