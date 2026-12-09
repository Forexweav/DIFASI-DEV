const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x13e14e => {
  const {
    args: _0x5ec545,
    reply: _0x28bb88
  } = _0x13e14e;
  const _0x3aebf9 = _0x5ec545.join(" ").trim();
  if (!_0x3aebf9) {
    return _0x28bb88("❌ Please provide text!\n\nExample: .blackpinklogo DIFASI BOT");
  }
  if (_0x3aebf9.length > 60) {
    return _0x28bb88("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x13e14e, "blackpinklogo", _0x3aebf9);
};