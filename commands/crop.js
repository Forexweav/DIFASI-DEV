const apply = require("../lib/imageProcessor");
module.exports = async _0x1a7ca9 => {
  const {
    args: _0x752933,
    reply: _0xacf2d8,
    prefix: _0x2d12f9,
    command: _0x3b0792
  } = _0x1a7ca9;
  if (!_0x752933[0] || !_0x752933[1]) {
    return _0xacf2d8("Usage: " + _0x2d12f9 + _0x3b0792 + " <width> <height>");
  }
  const _0x5a78ca = parseInt(_0x752933[0]);
  const _0x424f8c = parseInt(_0x752933[1]);
  if (isNaN(_0x5a78ca) || isNaN(_0x424f8c) || _0x5a78ca < 1 || _0x424f8c < 1) {
    return _0xacf2d8("❌ Invalid dimensions.");
  }
  await apply(_0x1a7ca9, async _0x39850d => _0x39850d.resize(_0x5a78ca, _0x424f8c, {
    fit: "cover"
  }));
};