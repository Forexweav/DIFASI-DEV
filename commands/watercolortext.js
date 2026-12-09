const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x58d7d5 => {
  const {
    args: _0x69d223,
    reply: _0x5787e1
  } = _0x58d7d5;
  const _0x349118 = _0x69d223.join(" ").trim();
  if (!_0x349118) {
    return _0x5787e1("❌ Please provide text!\n\nExample: .watercolortext DIFASI BOT");
  }
  if (_0x349118.length > 60) {
    return _0x5787e1("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x58d7d5, "watercolortext", _0x349118);
};