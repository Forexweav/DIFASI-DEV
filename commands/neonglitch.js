const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x8eae00 => {
  const {
    args: _0x4a15cd,
    reply: _0x4ce2e8
  } = _0x8eae00;
  const _0x379168 = _0x4a15cd.join(" ").trim();
  if (!_0x379168) {
    return _0x4ce2e8("❌ Please provide text!\n\nExample: .neonglitch DIFASI BOT");
  }
  if (_0x379168.length > 60) {
    return _0x4ce2e8("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x8eae00, "neonglitch", _0x379168);
};