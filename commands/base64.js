module.exports = async _0x199208 => {
  const {
    reply: _0x3fc78d,
    args: _0x19d057
  } = _0x199208;
  const _0x1720b4 = _0x19d057[0]?.toLowerCase();
  const _0x1dc0af = _0x19d057.slice(1).join(" ");
  if (!_0x1720b4 || !_0x1dc0af) {
    return _0x3fc78d("🔒 *BASE64*\n❌ Usage:\n• *.base64 encode <text>*\n• *.base64 decode <text>*\n");
  }
  if (_0x1720b4 === "encode") {
    const _0x2dd53d = Buffer.from(_0x1dc0af, "utf8").toString("base64");
    return _0x3fc78d(_0x2dd53d);
  } else if (_0x1720b4 === "decode") {
    try {
      const _0x1e75c9 = Buffer.from(_0x1dc0af, "base64").toString("utf8");
      return _0x3fc78d(_0x1e75c9);
    } catch (_0x5b48ce) {
      return _0x3fc78d("❌ Invalid Base64 string!");
    }
  } else {
    return _0x3fc78d("❌ Mode must be *encode* or *decode*");
  }
};