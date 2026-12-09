const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x50fc3d => {
  const {
    args: _0x1664fc,
    reply: _0x270657
  } = _0x50fc3d;
  const _0x3a3ed4 = _0x1664fc.join(" ").trim();
  if (!_0x3a3ed4) {
    return _0x270657("❌ Please provide text!\n\nExample: .deletingtext DIFASI BOT");
  }
  if (_0x3a3ed4.length > 60) {
    return _0x270657("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x50fc3d, "deletingtext", _0x3a3ed4);
};