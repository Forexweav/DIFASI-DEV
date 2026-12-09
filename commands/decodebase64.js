module.exports = async _0x1bd492 => {
  const {
    reply: _0x5a7f08,
    args: _0x4df322
  } = _0x1bd492;
  const _0x5972b3 = _0x4df322.join(" ");
  if (!_0x5972b3) {
    return _0x5a7f08("❌ Provide text to decode.");
  }
  try {
    const _0x103342 = Buffer.from(_0x5972b3, "base64").toString("utf8");
    return _0x5a7f08(_0x103342);
  } catch (_0x48360c) {
    return _0x5a7f08("❌ Invalid Base64 string!");
  }
};