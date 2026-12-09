const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x1aa57c => {
  const {
    args: _0x4a18f4,
    reply: _0x420c78
  } = _0x1aa57c;
  const _0x439b88 = _0x4a18f4.join(" ").trim();
  if (!_0x439b88) {
    return _0x420c78("❌ Please provide text!\n\nExample: .makingneon DIFASI BOT");
  }
  if (_0x439b88.length > 60) {
    return _0x420c78("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x1aa57c, "makingneon", _0x439b88);
};