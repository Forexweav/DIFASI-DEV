module.exports = async _0x9fdc0 => {
  const {
    reply: _0xf00596,
    args: _0x4186df
  } = _0x9fdc0;
  const _0x5e78b1 = _0x4186df.join(" ");
  if (!_0x5e78b1) {
    return _0xf00596("❌ Provide text to decode.");
  }
  try {
    const _0x2da374 = Buffer.from(_0x5e78b1, "base64").toString("utf8");
    return _0xf00596(_0x2da374);
  } catch (_0x3df65b) {
    return _0xf00596("❌ Invalid Base64 string!");
  }
};