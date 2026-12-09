const apply = require("../lib/imageProcessor");
module.exports = async _0x5e2013 => {
  const {
    args: _0xf87fe1,
    reply: _0x31b48b,
    prefix: _0x19a322,
    command: _0x4f514d
  } = _0x5e2013;
  const _0x37d3a1 = parseInt(_0xf87fe1[0]);
  if (isNaN(_0x37d3a1)) {
    return _0x31b48b("Usage: " + _0x19a322 + _0x4f514d + " <degrees> (e.g. 90)");
  }
  await apply(_0x5e2013, async _0x1293c3 => _0x1293c3.rotate(_0x37d3a1));
};