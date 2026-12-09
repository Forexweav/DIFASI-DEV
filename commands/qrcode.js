const QRCode = require("qrcode");
const path = require("path");
const fs = require("fs");
const {
  tmpdir
} = require("os");
module.exports = async _0xfb6bd3 => {
  const {
    reply: _0x35796c,
    sock: _0x39504d,
    jid: _0x16d2eb,
    msg: _0x20f78a,
    args: _0x1156d5
  } = _0xfb6bd3;
  if (!_0x1156d5.length) {
    return _0x35796c("❌ Provide text to generate QR code!\n_Example: .qrcode Hello World_");
  }
  const _0x3e8109 = _0x1156d5.join(" ");
  if (_0x3e8109.length > 500) {
    return _0x35796c("❌ Text too long! Maximum 500 characters.");
  }
  await _0x35796c("⏳ *Generating QR code...*");
  try {
    const _0x2b7e47 = path.join(tmpdir(), "vanguard_qr_" + Date.now() + ".png");
    await QRCode.toFile(_0x2b7e47, _0x3e8109, {
      width: 512,
      margin: 2,
      color: {
        dark: "#000000",
        light: "#ffffff"
      }
    });
    const _0xbbee93 = fs.readFileSync(_0x2b7e47);
    await _0x39504d.sendMessage(_0x16d2eb, {
      image: _0xbbee93,
      caption: "✅ *QR Code Generated!*\n📝 Content: _" + (_0x3e8109.length > 50 ? _0x3e8109.slice(0, 50) + "..." : _0x3e8109) + "_",
      mimetype: "image/png"
    }, {
      quoted: _0x20f78a
    });
    fs.unlinkSync(_0x2b7e47);
  } catch (_0x768f39) {
    await _0x35796c("❌ Failed to generate QR code: " + _0x768f39.message);
  }
};