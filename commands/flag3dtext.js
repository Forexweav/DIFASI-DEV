const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x4758c9 => {
  const {
    args: _0x1353a8,
    reply: _0x1c4324
  } = _0x4758c9;
  const _0x1adc2e = _0x1353a8.join(" ").trim();
  if (!_0x1adc2e) {
    return _0x1c4324("❌ Please provide text!\n\nExample: .flag3dtext DIFASI BOT");
  }
  if (_0x1adc2e.length > 60) {
    return _0x1c4324("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x4758c9, "flag3dtext", _0x1adc2e);
};