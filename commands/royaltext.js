const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x1b4363 => {
  const {
    args: _0x4cae6e,
    reply: _0x2d7b21
  } = _0x1b4363;
  const _0x97a35c = _0x4cae6e.join(" ").trim();
  if (!_0x97a35c) {
    return _0x2d7b21("❌ Please provide text!\n\nExample: .royaltext DIFASI BOT");
  }
  if (_0x97a35c.length > 60) {
    return _0x2d7b21("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x1b4363, "royaltext", _0x97a35c);
};