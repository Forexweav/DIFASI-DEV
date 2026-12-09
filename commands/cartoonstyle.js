const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x20e125 => {
  const {
    args: _0x1cdde3,
    reply: _0x2e28b2
  } = _0x20e125;
  const _0x18c370 = _0x1cdde3.join(" ").trim();
  if (!_0x18c370) {
    return _0x2e28b2("❌ Please provide text!\n\nExample: .cartoonstyle DIFASI BOT");
  }
  if (_0x18c370.length > 60) {
    return _0x2e28b2("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x20e125, "cartoonstyle", _0x18c370);
};