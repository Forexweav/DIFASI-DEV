'use strict';

const pdfParse = require("pdf-parse");
const {
  Document,
  Packer,
  Paragraph,
  TextRun
} = require("docx");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x2ad109 => {
  const {
    sock: _0x14f74e,
    msg: _0x6e7e23,
    jid: _0x417441,
    quoted: _0xdf5738,
    reply: _0x9f725,
    react: _0xa62134
  } = _0x2ad109;
  if (!_0xdf5738 || !_0xdf5738.message?.documentMessage) {
    return _0x9f725("❌ Please reply to a PDF document to convert it to Word.");
  }
  const _0x73a18d = _0xdf5738.message.documentMessage.mimetype || "";
  const _0x29e611 = _0xdf5738.message.documentMessage.fileName || "";
  if (!_0x73a18d.includes("pdf") && !_0x29e611.endsWith(".pdf")) {
    return _0x9f725("❌ The quoted file is not a valid PDF.");
  }
  await _0xa62134("⏳");
  try {
    const _0x2a90db = await downloadMediaMessage(_0xdf5738, "buffer", {}, {
      logger: console
    });
    const _0x13d32b = await pdfParse(_0x2a90db);
    const _0x1860dc = _0x13d32b.text;
    if (!_0x1860dc || _0x1860dc.trim() === "") {
      await _0xa62134("❌");
      return _0x9f725("❌ This PDF might be scanned images (OCR needed) or has no selectable text.");
    }
    const _0x4881f2 = _0x1860dc.split("\n").map(_0x2c99c6 => new Paragraph({
      children: [new TextRun({
        text: _0x2c99c6,
        size: 24
      })]
    }));
    const _0x1add0d = new Document({
      sections: [{
        properties: {},
        children: _0x4881f2
      }]
    });
    const _0x24f3d8 = await Packer.toBuffer(_0x1add0d);
    await _0x14f74e.sendMessage(_0x417441, {
      document: _0x24f3d8,
      mimetype: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      fileName: "Converted.docx",
      caption: "📝 *Here is your Word document.*\n_Note: Images and complex tables are removed._"
    }, {
      quoted: _0x6e7e23
    });
    await _0xa62134("✅");
  } catch (_0x123f3f) {
    console.error("[PDF2WORD]", _0x123f3f.message);
    await _0xa62134("❌");
    return _0x9f725("❌ Failed to convert PDF to Word.");
  }
};