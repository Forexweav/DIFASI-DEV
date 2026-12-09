'use strict';

const {
  jsPDF
} = require("jspdf");
const sharp = require("sharp");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x119b9e => {
  const {
    sock: _0x9babaf,
    msg: _0x41d895,
    jid: _0x5e75cf,
    quoted: _0x4d7700,
    reply: _0x415ef7,
    react: _0x5a111f
  } = _0x119b9e;
  if (!_0x4d7700 || !_0x4d7700.message?.imageMessage) {
    return _0x415ef7("❌ Please reply to an image to convert it to PDF.");
  }
  await _0x5a111f("⏳");
  try {
    const _0x5a2b45 = await downloadMediaMessage(_0x4d7700, "buffer", {}, {
      logger: console
    });
    const _0x5b210b = await sharp(_0x5a2b45).metadata();
    const _0x4438bf = _0x5b210b.width;
    const _0x24c02f = _0x5b210b.height;
    const _0x350549 = _0x4438bf > _0x24c02f ? "landscape" : "portrait";
    const _0x25a404 = new jsPDF({
      orientation: _0x350549,
      unit: "px",
      format: [_0x4438bf, _0x24c02f]
    });
    const _0x551a96 = _0x5a2b45.toString("base64");
    const _0x246b72 = _0x5b210b.format.toUpperCase() === "JPEG" ? "JPEG" : "PNG";
    _0x25a404.addImage("data:image/" + _0x5b210b.format + ";base64," + _0x551a96, _0x246b72, 0, 0, _0x4438bf, _0x24c02f);
    const _0x2a192e = Buffer.from(_0x25a404.output("arraybuffer"));
    await _0x9babaf.sendMessage(_0x5e75cf, {
      document: _0x2a192e,
      mimetype: "application/pdf",
      fileName: "Image.pdf",
      caption: "📄 *Here is your PDF.*"
    }, {
      quoted: _0x41d895
    });
    await _0x5a111f("✅");
  } catch (_0x5148e6) {
    console.error("[IMAGE2PDF]", _0x5148e6.message);
    await _0x5a111f("❌");
    return _0x415ef7("❌ Failed to convert image to PDF.");
  }
};