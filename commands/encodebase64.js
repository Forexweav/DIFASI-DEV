module.exports = async _0x3d5eef => {
  const {
    reply: _0x16ca7e,
    args: _0x4ef627
  } = _0x3d5eef;
  const _0x47eea7 = _0x4ef627.join(" ");
  if (!_0x47eea7) {
    return _0x16ca7e("❌ Provide text to encode.");
  }
  const _0x367c13 = Buffer.from(_0x47eea7, "utf8").toString("base64");
  return _0x16ca7e(_0x367c13);
};