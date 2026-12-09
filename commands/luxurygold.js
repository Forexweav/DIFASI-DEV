const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x3e260e => {
  const {
    args: _0x5bff90,
    reply: _0x3cc6fe
  } = _0x3e260e;
  const _0x248a69 = _0x5bff90.join(" ").trim();
  if (!_0x248a69) {
    return _0x3cc6fe("❌ Please provide text!\n\nExample: .luxurygold DIFASI BOT");
  }
  if (_0x248a69.length > 60) {
    return _0x3cc6fe("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x3e260e, "luxurygold", _0x248a69);
};