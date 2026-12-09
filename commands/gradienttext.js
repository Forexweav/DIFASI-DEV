const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x363615 => {
  const {
    args: _0x27d12b,
    reply: _0xe62359
  } = _0x363615;
  const _0x5da485 = _0x27d12b.join(" ").trim();
  if (!_0x5da485) {
    return _0xe62359("❌ Please provide text!\n\nExample: .gradienttext DIFASI BOT");
  }
  if (_0x5da485.length > 60) {
    return _0xe62359("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x363615, "gradienttext", _0x5da485);
};