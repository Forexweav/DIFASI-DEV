const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x572201 => {
  const {
    args: _0x408eb2,
    reply: _0x482098
  } = _0x572201;
  const _0x83da9c = _0x408eb2.join(" ").trim();
  if (!_0x83da9c) {
    return _0x482098("❌ Please provide text!\n\nExample: .topography DIFASI BOT");
  }
  if (_0x83da9c.length > 60) {
    return _0x482098("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x572201, "topography", _0x83da9c);
};