const apply = require("../lib/imageProcessor");
module.exports = async _0x2132ed => {
  const {
    args: _0x26cbe9,
    reply: _0x50a386,
    prefix: _0x37ccad,
    command: _0x55cb25
  } = _0x2132ed;
  if (!_0x26cbe9[0]) {
    return _0x50a386("Usage: " + _0x37ccad + _0x55cb25 + " <width> [height]");
  }
  const _0x21dad9 = parseInt(_0x26cbe9[0]);
  const _0xfdcad2 = _0x26cbe9[1] ? parseInt(_0x26cbe9[1]) : _0x21dad9;
  if (isNaN(_0x21dad9) || isNaN(_0xfdcad2) || _0x21dad9 < 1 || _0xfdcad2 < 1) {
    return _0x50a386("❌ Invalid dimensions.");
  }
  await apply(_0x2132ed, async _0x36a1e4 => _0x36a1e4.resize(_0x21dad9, _0xfdcad2, {
    fit: "inside"
  }));
};