'use strict';

const mammoth = require("mammoth");
const {
  jsPDF
} = require("jspdf");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x3830d8 => {
  const {
    sock: _0x13fdc3,
    msg: _0x4ed8ad,
    jid: _0x5857b7,
    quoted: _0x53f9c6,
    reply: _0x4f67e2,
    react: _0x3edf21
  } = _0x3830d8;
  if (!_0x53f9c6 || !_0x53f9c6.message?.documentMessage) {
    return _0x4f67e2("❌ Please reply to a Word document (.docx) to convert it to PDF.");
  }
  const _0x175137 = _0x53f9c6.message.documentMessage.mimetype || "";
  const _0x456680 = _0x53f9c6.message.documentMessage.fileName || "";
  if (!_0x175137.includes("word") && !_0x175137.includes("officedocument") && !_0x456680.endsWith(".docx")) {
    return _0x4f67e2("❌ The quoted file is not a valid Word document.");
  }
  await _0x3edf21("⏳");
  try {
    const _0x52ae02 = await downloadMediaMessage(_0x53f9c6, "buffer", {}, {
      logger: console
    });
    const _0x577c73 = await mammoth.extractRawText({
      buffer: _0x52ae02
    });
    const _0x5352de = _0x577c73.value;
    if (!_0x5352de || _0x5352de.trim() === "") {
      await _0x3edf21("❌");
      return _0x4f67e2("❌ Could not find any text inside the Word document.");
    }
    const _0x2dafb8 = new jsPDF();
    const _0x225621 = _0x2dafb8.splitTextToSize(_0x5352de, 180);
    _0x2dafb8.text(_0x225621, 15, 20);
    const _0x4805b8 = Buffer.from(_0x2dafb8.output("arraybuffer"));
    await _0x13fdc3.sendMessage(_0x5857b7, {
      document: _0x4805b8,
      mimetype: "application/pdf",
      fileName: "Converted.pdf",
      caption: "📄 *Here is your PDF.*\n_Note: Complex formatting may be lost._"
    }, {
      quoted: _0x4ed8ad
    });
    await _0x3edf21("✅");
  } catch (_0x1fadfc) {
    console.error("[WORD2PDF]", _0x1fadfc.message);
    await _0x3edf21("❌");
    return _0x4f67e2("❌ Failed to convert Word to PDF.");
  }
};