'use strict';

const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x5e607e => {
  const {
    sock: _0x1c798a,
    msg: _0x2bf9e3,
    jid: _0x3a5de0,
    quoted: _0x5284d2,
    reply: _0x5161e8,
    react: _0x2b54fe,
    prefix: _0xf6c76c,
    command: _0x1dce47
  } = _0x5e607e;
  if (!_0x5284d2 || !_0x5284d2.message?.documentMessage) {
    return _0x5161e8("❌ Please reply to a PDF or Word (.docx) document.");
  }
  const _0x180a4c = _0x5284d2.message.documentMessage.mimetype;
  const _0x422f3c = _0x180a4c.includes("pdf");
  const _0x266845 = _0x180a4c.includes("word") || _0x180a4c.includes("officedocument");
  if (!_0x422f3c && !_0x266845) {
    return _0x5161e8("❌ Only PDF and .docx files are supported.");
  }
  await _0x2b54fe("📄");
  try {
    const _0x8f5f02 = await downloadMediaMessage(_0x5284d2, "buffer", {}, {
      logger: console
    });
    let _0x3cbffc = "";
    if (_0x422f3c) {
      const _0x3df5fe = await pdfParse(_0x8f5f02);
      _0x3cbffc = _0x3df5fe.text;
    } else if (_0x266845) {
      const _0x43d1af = await mammoth.extractRawText({
        buffer: _0x8f5f02
      });
      _0x3cbffc = _0x43d1af.value;
    }
    if (!_0x3cbffc || _0x3cbffc.trim() === "") {
      return _0x5161e8("❌ Could not find any text inside this document.");
    }
    if (_0x3cbffc.length > 3000) {
      _0x3cbffc = _0x3cbffc.substring(0, 3000) + "\n\n... [Document truncated due to length]";
    }
    await _0x2b54fe("✅");
    return _0x5161e8("📄 *Extracted Text:*\n\n" + _0x3cbffc);
  } catch (_0x1a98c8) {
    console.error("[READDOC]", _0x1a98c8.message);
    await _0x2b54fe("❌");
    return _0x5161e8("❌ Failed to read the document.");
  }
};