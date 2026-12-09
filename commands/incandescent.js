const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x2732ca => {
  const {
    args: _0x30a01f,
    reply: _0x553897
  } = _0x2732ca;
  const _0x3b8940 = _0x30a01f.join(" ").trim();
  if (!_0x3b8940) {
    return _0x553897("❌ Please provide text!\n\nExample: .incandescent DIFASI BOT");
  }
  if (_0x3b8940.length > 60) {
    return _0x553897("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x2732ca, "incandescent", _0x3b8940);
};