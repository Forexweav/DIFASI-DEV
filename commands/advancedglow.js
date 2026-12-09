const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x29bec2 => {
  const {
    args: _0xd08cac,
    reply: _0x3005cf
  } = _0x29bec2;
  const _0x307c9b = _0xd08cac.join(" ").trim();
  if (!_0x307c9b) {
    return _0x3005cf("❌ Please provide text!\n\nExample: .advancedglow DIFASI BOT");
  }
  if (_0x307c9b.length > 60) {
    return _0x3005cf("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x29bec2, "advancedglow", _0x307c9b);
};