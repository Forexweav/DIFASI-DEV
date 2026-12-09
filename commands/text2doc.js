'use strict';

const {
  Document,
  Packer,
  Paragraph,
  TextRun
} = require("docx");
module.exports = async _0x355ce8 => {
  const {
    sock: _0x5afa99,
    msg: _0x192aa9,
    jid: _0x2bb361,
    args: _0x450bbf,
    reply: _0x42b362,
    react: _0x1dd6a3,
    prefix: _0x5ab653,
    command: _0x397226
  } = _0x355ce8;
  const _0x497774 = _0x5ab653 === "none" || _0x5ab653 === "" || _0x5ab653 == null ? "" : _0x5ab653;
  const _0x58c7ce = "" + _0x497774 + _0x397226;
  const _0x4e3cd2 = _0x450bbf.join(" ");
  if (!_0x4e3cd2) {
    return _0x42b362("📝 *Text to Word*\n\nUsage: `" + _0x58c7ce + " <text>`\nExample: `" + _0x58c7ce + " This is my document content.`");
  }
  await _0x1dd6a3("⏳");
  try {
    const _0x495232 = new Document({
      sections: [{
        properties: {},
        children: [new Paragraph({
          children: [new TextRun({
            text: _0x4e3cd2,
            size: 24
          })]
        })]
      }]
    });
    const _0x23aa59 = await Packer.toBuffer(_0x495232);
    await _0x5afa99.sendMessage(_0x2bb361, {
      document: _0x23aa59,
      mimetype: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      fileName: "Document.docx",
      caption: "📝 *Here is your Word document.*"
    }, {
      quoted: _0x192aa9
    });
    await _0x1dd6a3("✅");
  } catch (_0x1f005d) {
    console.error("[TEXT2DOC]", _0x1f005d.message);
    await _0x1dd6a3("❌");
    return _0x42b362("❌ Failed to generate Word document.");
  }
};