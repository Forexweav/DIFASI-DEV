const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x51f3fb => {
  const {
    args: _0x456096,
    reply: _0x20099f
  } = _0x51f3fb;
  const _0x4c6989 = _0x456096.join(" ").trim();
  if (!_0x4c6989) {
    return _0x20099f("❌ Please provide text!\n\nExample: .sand DIFASI BOT");
  }
  if (_0x4c6989.length > 60) {
    return _0x20099f("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x51f3fb, "sand", _0x4c6989);
};