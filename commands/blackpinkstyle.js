const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x9e7816 => {
  const {
    args: _0x323219,
    reply: _0x42ed17
  } = _0x9e7816;
  const _0x5530de = _0x323219.join(" ").trim();
  if (!_0x5530de) {
    return _0x42ed17("❌ Please provide text!\n\nExample: .blackpinkstyle DIFASI BOT");
  }
  if (_0x5530de.length > 60) {
    return _0x42ed17("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x9e7816, "blackpinkstyle", _0x5530de);
};