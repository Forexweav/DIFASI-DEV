const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x24fa8f => {
  const {
    args: _0x274173,
    reply: _0x567024
  } = _0x24fa8f;
  const _0x1ac684 = _0x274173.join(" ").trim();
  if (!_0x1ac684) {
    return _0x567024("❌ Please provide text!\n\nExample: .summerbeach DIFASI BOT");
  }
  if (_0x1ac684.length > 60) {
    return _0x567024("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x24fa8f, "summerbeach", _0x1ac684);
};