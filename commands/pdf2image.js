'use strict';

const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  exec
} = require("child_process");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x2ad85f => {
  const {
    sock: _0x32c26f,
    msg: _0xa3b8f3,
    jid: _0x29ea14,
    quoted: _0x5be8c8,
    reply: _0x2b9c70,
    react: _0x5dc2e7
  } = _0x2ad85f;
  if (!_0x5be8c8 || !_0x5be8c8.message?.documentMessage) {
    return _0x2b9c70("❌ Please reply to a PDF document.");
  }
  const _0x2aadc0 = _0x5be8c8.message.documentMessage.mimetype || "";
  if (!_0x2aadc0.includes("pdf")) {
    return _0x2b9c70("❌ The quoted file is not a PDF.");
  }
  await _0x5dc2e7("⏳");
  const _0x84af36 = path.join(os.tmpdir(), "doc_" + Date.now() + ".pdf");
  const _0x237d14 = path.join(os.tmpdir(), "img_" + Date.now());
  try {
    const _0x4cb5fa = await downloadMediaMessage(_0x5be8c8, "buffer", {}, {
      logger: console
    });
    fs.writeFileSync(_0x84af36, _0x4cb5fa);
    await new Promise((_0x5d6a04, _0x17d842) => {
      exec("pdftoppm -png -r 150 -f 1 -l 1 \"" + _0x84af36 + "\" \"" + _0x237d14 + "\"", _0x531e44 => {
        if (_0x531e44) {
          return _0x17d842(_0x531e44);
        }
        _0x5d6a04();
      });
    });
    let _0x25d39a = _0x237d14 + "-1.png";
    if (!fs.existsSync(_0x25d39a)) {
      _0x25d39a = _0x237d14 + "-01.png";
    }
    if (!fs.existsSync(_0x25d39a)) {
      throw new Error("Output image not found");
    }
    const _0x3bf3f8 = fs.readFileSync(_0x25d39a);
    await _0x32c26f.sendMessage(_0x29ea14, {
      image: _0x3bf3f8,
      caption: "🖼️ *Page 1 of your PDF.*"
    }, {
      quoted: _0xa3b8f3
    });
    await _0x5dc2e7("✅");
  } catch (_0x48eeec) {
    console.error("[PDF2IMAGE]", _0x48eeec.message);
    await _0x5dc2e7("❌");
    if (_0x48eeec.message.includes("not found") || _0x48eeec.message.includes("is not recognized")) {
      return _0x2b9c70("❌ System tool `pdftoppm` is missing.\nHost needs to install: `sudo apt install poppler-utils`");
    }
    return _0x2b9c70("❌ Failed to convert PDF to image.");
  } finally {
    try {
      if (fs.existsSync(_0x84af36)) {
        fs.unlinkSync(_0x84af36);
      }
    } catch (_0x27cc4b) {}
    try {
      if (fs.existsSync(_0x237d14 + "-1.png")) {
        fs.unlinkSync(_0x237d14 + "-1.png");
      }
    } catch (_0x3bb612) {}
    try {
      if (fs.existsSync(_0x237d14 + "-01.png")) {
        fs.unlinkSync(_0x237d14 + "-01.png");
      }
    } catch (_0x3e8a64) {}
  }
};