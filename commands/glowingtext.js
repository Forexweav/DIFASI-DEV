const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x42c9de => {
  const {
    args: _0x73b4af,
    reply: _0x4950ac
  } = _0x42c9de;
  const _0x31584f = _0x73b4af.join(" ").trim();
  if (!_0x31584f) {
    return _0x4950ac("❌ Please provide text!\n\nExample: .glowingtext DIFASI BOT");
  }
  if (_0x31584f.length > 60) {
    return _0x4950ac("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x42c9de, "glowingtext", _0x31584f);
};