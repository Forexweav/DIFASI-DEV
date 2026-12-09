module.exports = async _0x5298a2 => {
  const {
    reply: _0x2698e1,
    args: _0x39e681
  } = _0x5298a2;
  const _0xc327bc = _0x39e681.join(" ");
  if (!_0xc327bc) {
    return _0x2698e1("❌ Provide text to encode.");
  }
  const _0x426e61 = Buffer.from(_0xc327bc, "utf8").toString("base64");
  return _0x2698e1(_0x426e61);
};