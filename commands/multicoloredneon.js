const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x50ba23 => {
  const {
    args: _0x145b37,
    reply: _0x3cf2c3
  } = _0x50ba23;
  const _0x5b2da2 = _0x145b37.join(" ").trim();
  if (!_0x5b2da2) {
    return _0x3cf2c3("❌ Please provide text!\n\nExample: .multicoloredneon DIFASI BOT");
  }
  if (_0x5b2da2.length > 60) {
    return _0x3cf2c3("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x50ba23, "multicoloredneon", _0x5b2da2);
};