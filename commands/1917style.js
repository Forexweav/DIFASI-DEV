const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x3f1866 => {
  const {
    args: _0x2214dd,
    reply: _0x165239
  } = _0x3f1866;
  const _0x5c7695 = _0x2214dd.join(" ").trim();
  if (!_0x5c7695) {
    return _0x165239("❌ Please provide text!\n\nExample: .1917style DIFASI BOT");
  }
  if (_0x5c7695.length > 60) {
    return _0x165239("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x3f1866, "1917style", _0x5c7695);
};