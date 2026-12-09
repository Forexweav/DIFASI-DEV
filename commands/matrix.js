const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x157bdb => {
  const {
    args: _0x9719f5,
    reply: _0x19e0fd
  } = _0x157bdb;
  const _0x227ea9 = _0x9719f5.join(" ").trim();
  if (!_0x227ea9) {
    return _0x19e0fd("❌ Please provide text!\n\nExample: .matrix DIFASI BOT");
  }
  if (_0x227ea9.length > 60) {
    return _0x19e0fd("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x157bdb, "matrix", _0x227ea9);
};