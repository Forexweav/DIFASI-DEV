const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  sendReport
} = require("../lib/reportHelper");
const fs = require("fs");
const path = require("path");
const pkgPath = path.join(__dirname, "..", "package.json");
let version = "unknown";
try {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  version = pkg.version || "unknown";
} catch (_0x40d374) {}
module.exports = async _0xc2161d => {
  const {
    sock: _0x1972ff,
    msg: _0x2988a9,
    jid: _0x44cb0c,
    sender: _0x2709b0,
    args: _0x22f9ae,
    reply: _0x41b51b,
    quoted: _0x2f24fe
  } = _0xc2161d;
  let _0x58e18a = _0x22f9ae.join(" ").trim();
  let _0x3968d4 = null;
  let _0x25625a = null;
  let _0x51a361 = null;
  let _0x12d826 = "";
  if (_0x2f24fe) {
    _0x3968d4 = _0x2f24fe.message;
    const _0x21ba51 = Object.keys(_0x3968d4);
    for (const _0x2cfc5d of _0x21ba51) {
      if (_0x2cfc5d === "imageMessage") {
        _0x25625a = "image";
        _0x12d826 = _0x3968d4.imageMessage?.caption || "";
        break;
      } else if (_0x2cfc5d === "videoMessage") {
        _0x25625a = "video";
        _0x12d826 = _0x3968d4.videoMessage?.caption || "";
        const _0x1ef108 = _0x3968d4.videoMessage?.seconds || 0;
        if (_0x1ef108 > 30) {
          return _0x41b51b("❌ Video too long (max 30 seconds).");
        }
        break;
      } else if (_0x2cfc5d === "audioMessage") {
        return _0x41b51b("❌ Audio / voice notes are not supported.");
      } else if (_0x2cfc5d === "documentMessage") {
        return _0x41b51b("❌ Documents are not supported.");
      } else if (_0x2cfc5d === "stickerMessage") {
        return _0x41b51b("❌ Stickers are not supported.");
      }
    }
  }
  if (!_0x58e18a && !_0x25625a) {
    return _0x41b51b("🐛 Report a bug\n\n• .report <description>\n• photo/video with caption .report <description>\n\nAllowed: text, 1 photo, 1 video (max 30s)\nNot allowed: voice, documents, stickers");
  }
  const _0x281d80 = (_0x58e18a + " " + _0x12d826).trim();
  if (_0x281d80.length < 5) {
    return _0x41b51b("❌ Please provide a description (min 5 characters).");
  }
  if (_0x281d80.length > 1000) {
    return _0x41b51b("❌ Description too long (max 1000 chars).");
  }
  if (_0x25625a && _0x2f24fe) {
    try {
      _0x51a361 = await downloadMediaMessage(_0x2f24fe, "buffer", {}, {
        logger: console,
        reuploadRequest: _0x1972ff.updateMediaMessage
      });
    } catch (_0x3e81d2) {
      return _0x41b51b("❌ Failed to download media. Please resend and try again.");
    }
  }
  const _0x25ffb6 = _0x2709b0;
  const _0x106a79 = _0x2988a9.pushName || "Unknown";
  const _0x5c2842 = _0x44cb0c.endsWith("@g.us") ? "group" : "dm";
  let _0x26f397 = null;
  let _0x4b5d88 = null;
  if (_0x2988a9.key?.remoteJidAlt && _0x2988a9.key.remoteJidAlt.includes("@s.whatsapp.net")) {
    _0x4b5d88 = _0x2988a9.key.remoteJidAlt.split("@")[0];
  }
  if (_0x5c2842 === "group") {
    try {
      const _0xda6773 = await _0x1972ff.groupMetadata(_0x44cb0c);
      _0x26f397 = _0xda6773.subject || _0x44cb0c;
    } catch (_0x541738) {}
  }
  try {
    const _0x38fab6 = await sendReport({
      lid: _0x25ffb6,
      senderName: _0x106a79,
      senderJid: _0x2709b0,
      chatJid: _0x44cb0c,
      chatType: _0x5c2842,
      groupName: _0x26f397,
      description: _0x281d80,
      mediaType: _0x25625a,
      mediaBuffer: _0x51a361,
      phoneNumber: _0x4b5d88,
      version: version
    });
    return _0x41b51b(_0x38fab6.message);
  } catch (_0x1563c6) {
    console.error("[report] Error:", _0x1563c6);
    return _0x41b51b("❌ Failed to send report: " + _0x1563c6.message);
  }
};