'use strict';

const {
  jsPDF
} = require("jspdf");
module.exports = async _0x55e947 => {
  const {
    sock: _0x420022,
    msg: _0x4f5264,
    jid: _0x32c4da,
    args: _0x8846e4,
    reply: _0x255938,
    react: _0x21aadd,
    prefix: _0x3777c7,
    command: _0x3f20c5
  } = _0x55e947;
  const _0x22ed01 = _0x3777c7 === "none" || _0x3777c7 === "" || _0x3777c7 == null ? "" : _0x3777c7;
  const _0x4b4c4d = "" + _0x22ed01 + _0x3f20c5;
  const _0xb4b216 = _0x8846e4.join(" ");
  if (!_0xb4b216) {
    return _0x255938("📄 *Text to PDF*\n\nUsage: `" + _0x4b4c4d + " <text>`\nExample: `" + _0x4b4c4d + " This is my document content.`");
  }
  await _0x21aadd("⏳");
  try {
    const _0x1023a6 = new jsPDF();
    const _0x34acf9 = _0x1023a6.splitTextToSize(_0xb4b216, 180);
    _0x1023a6.text(_0x34acf9, 15, 20);
    const _0x1cd56f = Buffer.from(_0x1023a6.output("arraybuffer"));
    await _0x420022.sendMessage(_0x32c4da, {
      document: _0x1cd56f,
      mimetype: "application/pdf",
      fileName: "Document.pdf",
      caption: "📄 *Here is your PDF document.*"
    }, {
      quoted: _0x4f5264
    });
    await _0x21aadd("✅");
  } catch (_0x522b26) {
    console.error("[TEXT2PDF]", _0x522b26.message);
    await _0x21aadd("❌");
    return _0x255938("❌ Failed to generate PDF.");
  }
};