'use strict';

const path = require("path");
const {
  MAX_SECONDS,
  downloadMedia,
  toOpus,
  stickerFromBuffer,
  addStickerExif
} = require("../lib/stickeraudio/media");
const {
  sendSoundSticker
} = require("../lib/stickeraudio/send");
const AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|amr|wma|3gp)$/i;
function unwrap(_0x2e6d36) {
  let _0x4a58d = _0x2e6d36 || {};
  for (let _0xb2a8e = 0; _0xb2a8e < 5; _0xb2a8e++) {
    const _0x2ae272 = Object.keys(_0x4a58d)[0];
    if (_0x2ae272 === "ephemeralMessage" || _0x2ae272 === "viewOnceMessage" || _0x2ae272 === "viewOnceMessageV2" || _0x2ae272 === "viewOnceMessageV2Extension" || _0x2ae272 === "documentWithCaptionMessage") {
      _0x4a58d = _0x4a58d[_0x2ae272]?.message || _0x4a58d[_0x2ae272] || {};
    } else {
      break;
    }
  }
  return _0x4a58d;
}
function mediaInfo(_0xb935c0) {
  const _0x3b8216 = unwrap(_0xb935c0);
  for (const [_0x25449a, _0x874767] of [["videoMessage", "video"], ["documentMessage", "document"]]) {
    const _0x50833b = _0x3b8216[_0x25449a];
    if (!_0x50833b) {
      continue;
    }
    if (_0x874767 === "document") {
      const _0x40c2f6 = String(_0x50833b.mimetype || "").toLowerCase();
      const _0x11371e = String(_0x50833b.fileName || "");
      if (_0x40c2f6.startsWith("video/") || /\.(mp4|mkv|avi|mov)$/i.test(_0x11371e)) {
        return {
          type: "video",
          downloadType: "document",
          media: _0x50833b,
          message: _0x3b8216
        };
      }
      return {
        type: "document",
        downloadType: "document",
        media: _0x50833b,
        message: _0x3b8216
      };
    }
    return {
      type: _0x874767,
      downloadType: _0x874767,
      media: _0x50833b,
      message: _0x3b8216
    };
  }
  return null;
}
module.exports = async function sa2Handler(_0x312dbe) {
  const {
    sock: _0x332bef,
    msg: _0x289d80,
    jid: _0x16dcd5,
    quoted: _0x107bed,
    reply: _0x2f29e1,
    react: _0x599dcd,
    sender: _0x1a992b
  } = _0x312dbe;
  const _0x38efd0 = mediaInfo(_0x289d80.message);
  const _0x2e24ba = _0x107bed?.message ? mediaInfo(_0x107bed.message) : null;
  const _0x1c7f85 = _0x38efd0 || _0x2e24ba;
  if (!_0x1c7f85 || _0x1c7f85.type !== "video") {
    return _0x2f29e1("❌ Please reply to a video. This command only accepts video inputs to extract its own audio.");
  }
  let _0x103ec9 = null;
  if (_0x38efd0?.type === "video") {
    _0x103ec9 = _0x289d80.key;
  } else if (_0x2e24ba?.type === "video" && _0x107bed) {
    _0x103ec9 = _0x107bed.key || {
      remoteJid: _0x16dcd5,
      id: _0x107bed.stanzaId,
      participant: _0x107bed.participant,
      fromMe: false
    };
  }
  try {
    await _0x599dcd("⏳");
    const _0x59b9b4 = await downloadMedia(_0x1c7f85.media, _0x1c7f85.downloadType);
    const _0x801ff1 = await toOpus(_0x59b9b4, _0x1c7f85.downloadType === "document" ? "mp4" : "mp4", MAX_SECONDS);
    const _0x40e366 = await stickerFromBuffer(_0x59b9b4, "video", _0x801ff1.seconds);
    const _0x42be3e = require("../config");
    const _0x36e535 = await addStickerExif(_0x40e366, _0x42be3e.stickerPackname || _0x42be3e.sticker_packname || _0x42be3e.packname || _0x42be3e.botName, _0x42be3e.stickerAuthor || _0x42be3e.sticker_author || _0x42be3e.author || _0x42be3e.botName);
    await sendSoundSticker(_0x332bef, _0x16dcd5, _0x36e535, _0x801ff1.buffer, _0x801ff1.seconds, _0x289d80);
    if (_0x103ec9) {
      try {
        await _0x332bef.sendMessage(_0x16dcd5, {
          delete: _0x103ec9
        });
      } catch (_0x171798) {
        console.warn("[SA2] Could not delete source video:", _0x171798.message);
      }
    }
    await _0x599dcd("✅");
  } catch (_0x2538ea) {
    console.error("[SA2] Error:", _0x2538ea?.stack || _0x2538ea);
    try {
      if (_0x599dcd) {
        await _0x599dcd("❌");
      }
    } catch {}
    await _0x2f29e1("❌ Failed to create sound sticker.\n" + String(_0x2538ea?.message || _0x2538ea).slice(0, 500));
  }
};