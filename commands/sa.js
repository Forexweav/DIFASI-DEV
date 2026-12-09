'use strict';

const path = require("path");
const {
  getSelection,
  setSelection,
  clearSelection,
  TTL
} = require("../lib/stickeraudio/cache");
const {
  MAX_SECONDS,
  downloadMedia,
  ttsBuffer,
  toOpus,
  stickerFromBuffer,
  addStickerExif
} = require("../lib/stickeraudio/media");
const {
  sendSoundSticker
} = require("../lib/stickeraudio/send");
const VISUAL_TYPES = new Set(["image", "video", "sticker"]);
const AUDIO_EXT = /\.(mp3|m4a|aac|ogg|oga|opus|wav|flac|amr|wma|3gp)$/i;
function unwrap(_0x44e2b0) {
  let _0x40140b = _0x44e2b0 || {};
  for (let _0x429c01 = 0; _0x429c01 < 5; _0x429c01++) {
    const _0x339ee1 = Object.keys(_0x40140b)[0];
    if (_0x339ee1 === "ephemeralMessage" || _0x339ee1 === "viewOnceMessage" || _0x339ee1 === "viewOnceMessageV2" || _0x339ee1 === "viewOnceMessageV2Extension" || _0x339ee1 === "documentWithCaptionMessage") {
      _0x40140b = _0x40140b[_0x339ee1]?.message || _0x40140b[_0x339ee1] || {};
    } else {
      break;
    }
  }
  return _0x40140b;
}
function mediaInfo(_0xc4026) {
  const _0x2d15cf = unwrap(_0xc4026);
  for (const [_0x5375fb, _0x5a0647] of [["imageMessage", "image"], ["videoMessage", "video"], ["stickerMessage", "sticker"], ["audioMessage", "audio"], ["documentMessage", "document"]]) {
    const _0x15f3ce = _0x2d15cf[_0x5375fb];
    if (!_0x15f3ce) {
      continue;
    }
    if (_0x5a0647 === "document") {
      const _0x30dc85 = String(_0x15f3ce.mimetype || "").toLowerCase();
      const _0x34b63d = String(_0x15f3ce.fileName || "");
      if (_0x30dc85.startsWith("audio/") || AUDIO_EXT.test(_0x34b63d)) {
        return {
          type: "audio",
          downloadType: "document",
          media: _0x15f3ce,
          message: _0x2d15cf
        };
      }
      if (_0x30dc85.startsWith("image/")) {
        return {
          type: "image",
          downloadType: "document",
          media: _0x15f3ce,
          message: _0x2d15cf
        };
      }
      if (_0x30dc85.startsWith("video/")) {
        return {
          type: "video",
          downloadType: "document",
          media: _0x15f3ce,
          message: _0x2d15cf
        };
      }
      return {
        type: "document",
        downloadType: "document",
        media: _0x15f3ce,
        message: _0x2d15cf
      };
    }
    return {
      type: _0x5a0647,
      downloadType: _0x5a0647,
      media: _0x15f3ce,
      message: _0x2d15cf
    };
  }
  return null;
}
function getQuotedMessageKey(_0x3131d4, _0x14b24b, _0x49d279) {
  if (!_0x3131d4) {
    return null;
  }
  if (_0x3131d4.key?.id) {
    return _0x3131d4.key;
  }
  const _0x445319 = _0x3131d4.stanzaId || _0x3131d4.id;
  if (!_0x445319) {
    return null;
  }
  const _0x25b1ea = _0x3131d4.sender || _0x3131d4.participant || _0x3131d4.participantJid;
  const _0x55dec2 = String(_0x49d279?.user?.id || "").split(":")[0];
  const _0x5bfb2b = String(_0x25b1ea || "").split(":")[0];
  const _0x29dd1b = _0x3131d4.fromMe === true || Boolean(_0x55dec2 && _0x5bfb2b && _0x5bfb2b === _0x55dec2);
  const _0x5b070d = {
    remoteJid: _0x14b24b,
    id: _0x445319,
    fromMe: _0x29dd1b
  };
  if (_0x25b1ea && String(_0x14b24b).endsWith("@g.us")) {
    _0x5b070d.participant = _0x25b1ea;
  }
  return _0x5b070d;
}
async function deleteSourceVideo(_0x2df08e, _0x33d5c6, _0x3f7d86) {
  if (!_0x3f7d86?.id) {
    return false;
  }
  try {
    await _0x2df08e.sendMessage(_0x33d5c6, {
      delete: _0x3f7d86
    });
    return true;
  } catch (_0x5c3fc2) {
    console.error("[SA] Could not delete source video:", _0x5c3fc2?.message || _0x5c3fc2);
    return false;
  }
}
function help(_0x9f7eac) {
  const _0x178961 = (_0x9f7eac || ".") + "sa";
  return ["🔊 *" + _0x178961 + " — WhatsApp Sound Sticker*", "", "1. Reply to an image/video/sticker: *" + _0x178961 + " Hello there* (TTS)", "2. Reply to a video: *" + _0x178961 + "* (Extracts its own audio)", "3. Reply to an image/sticker: *" + _0x178961 + "* (Caches visual) -> Reply to audio: *" + _0x178961 + "*", "4. Reply to an audio: *" + _0x178961 + "* (Caches audio) -> Reply to image/sticker: *" + _0x178961 + "*", "", "Use *" + _0x178961 + " cancel* to clear a saved selection.", "_Selection expires in 5 minutes._"].join("\n");
}
module.exports = async function saHandler(_0x9eba00) {
  const {
    sock: _0x3ac028,
    msg: _0xb11736,
    jid: _0x565b10,
    args = [],
    quoted: _0x2828c3,
    reply: _0x28d8ef,
    react: _0x558d1b,
    sender: _0x2f80e8,
    prefix: _0x4a0efb
  } = _0x9eba00;
  const _0x2d74ed = _0x2f80e8 || _0xb11736.key?.participant || _0xb11736.key?.remoteJid || "unknown";
  const _0x2f7895 = args.join(" ").trim();
  const _0x79625d = _0x2f7895.toLowerCase();
  if (_0x79625d === "cancel" || _0x79625d === "batal") {
    const _0x63eeff = clearSelection(_0x565b10, _0x2d74ed);
    return _0x28d8ef(_0x63eeff ? "✅ Saved .sa selection cleared." : "There is no saved .sa selection.");
  }
  const _0x382f97 = mediaInfo(_0xb11736.message);
  const _0x34cd6 = _0x2828c3?.message ? mediaInfo(_0x2828c3.message) : null;
  const _0x644dfa = _0x382f97 || _0x34cd6;
  const _0x1d5d7a = getSelection(_0x565b10, _0x2d74ed) || {};
  const _0x4aeb19 = _0x1d5d7a.visual;
  const _0x377191 = _0x1d5d7a.audio;
  if (_0x2f7895) {
    const _0x3d027e = _0x644dfa && VISUAL_TYPES.has(_0x644dfa.type) ? _0x644dfa : _0x4aeb19;
    if (!_0x3d027e) {
      return _0x28d8ef("Please reply to an image, video, or sticker to add TTS audio.");
    }
    return execute(_0x3ac028, _0x565b10, _0x28d8ef, _0x558d1b, _0xb11736, _0x3d027e, {
      type: "tts",
      text: _0x2f7895
    }, true, _0x2d74ed);
  }
  if (!_0x644dfa) {
    return _0x28d8ef(help(_0x4a0efb));
  }
  if (_0x644dfa.type === "image" || _0x644dfa.type === "sticker") {
    if (_0x377191) {
      return execute(_0x3ac028, _0x565b10, _0x28d8ef, _0x558d1b, _0xb11736, _0x644dfa, {
        type: "legacyAudio",
        info: _0x377191
      }, true, _0x2d74ed);
    } else {
      setSelection(_0x565b10, _0x2d74ed, "visual", _0x644dfa);
      const _0x25585f = _0x644dfa.type === "sticker" ? "Sticker" : "Image";
      return _0x28d8ef("✅ " + _0x25585f + " received.\nNow reply to an audio/voice note with .sa to generate the sound sticker.");
    }
  }
  if (_0x644dfa.type === "audio") {
    if (_0x4aeb19) {
      return execute(_0x3ac028, _0x565b10, _0x28d8ef, _0x558d1b, _0xb11736, _0x4aeb19, {
        type: "current",
        info: _0x644dfa
      }, true, _0x2d74ed);
    } else {
      setSelection(_0x565b10, _0x2d74ed, "audio", _0x644dfa);
      return _0x28d8ef("✅ Audio received.\nNow reply to an image, sticker, or video with .sa to generate the sound sticker.");
    }
  }
  if (_0x644dfa.type === "video") {
    if (_0x4aeb19) {
      return execute(_0x3ac028, _0x565b10, _0x28d8ef, _0x558d1b, _0xb11736, _0x4aeb19, {
        type: "current",
        info: _0x644dfa
      }, true, _0x2d74ed);
    } else {
      setSelection(_0x565b10, _0x2d74ed, "visual", _0x644dfa);
      await execute(_0x3ac028, _0x565b10, _0x28d8ef, _0x558d1b, _0xb11736, _0x644dfa, {
        type: "current",
        info: _0x644dfa
      }, false, _0x2d74ed);
      return;
    }
  }
  return _0x28d8ef(help(_0x4a0efb));
};
async function execute(_0x5200ac, _0x1c2125, _0x6535c5, _0x138edd, _0x3cb072, _0x2bfc9c, _0x2d3843, _0x289bb9, _0x266c54) {
  const _0x3a119c = {
    CZOrp: function (_0x20bb0c, _0x3c9893) {
      return _0x20bb0c === _0x3c9893;
    },
    vvaXE: "video",
    NDMvA: "current",
    uGHMm: function (_0x47b423, _0x49360b) {
      return _0x47b423?.(_0x49360b);
    },
    YcdZf: "bin",
    rfiyC: function (_0x1366c3, _0x49dfae, _0x62a23c) {
      return _0x1366c3(_0x49dfae, _0x62a23c);
    },
    VJAyq: "tts",
    KlHQt: "mp3",
    OvbEF: "The selected audio message is unavailable.",
    afTmS: function (_0x5be4d9, _0x12a158, _0x49110b) {
      return _0x5be4d9(_0x12a158, _0x49110b);
    },
    tNtdC: function (_0x3d2f98, _0x58b399) {
      return _0x3d2f98 === _0x58b399;
    },
    FzqbM: "document",
    uywGC: "audio",
    HSgPl: "ogg",
    rbpOy: "mp4",
    AtDHl: function (_0x50a7f6, _0x23c68c) {
      return _0x50a7f6(_0x23c68c);
    },
    vWXBe: function (_0x83b7ff, _0x4ea6c5, _0x52fd97, _0x51539a) {
      return _0x83b7ff(_0x4ea6c5, _0x52fd97, _0x51539a);
    },
    jSGVu: function (_0x13d586, _0x38df8e) {
      return _0x13d586(_0x38df8e);
    },
    pGlPU: "../config",
    CVBuy: function (_0x1479ea, _0xb60fcf, _0x3a196c, _0x5c6f68) {
      return _0x1479ea(_0xb60fcf, _0x3a196c, _0x5c6f68);
    },
    hQSqZ: function (_0x145073, _0x4cb65b, _0x38f627, _0x570571, _0x20b3d5, _0x49f8b2, _0x5336f7) {
      return _0x145073(_0x4cb65b, _0x38f627, _0x570571, _0x20b3d5, _0x49f8b2, _0x5336f7);
    },
    CQCSk: "[SA] Sticker sent, but source video could not be deleted.",
    hasNY: "[SA] Sound sticker error:",
    UKocK: function (_0x19d512, _0x14845c) {
      return _0x19d512(_0x14845c);
    },
    ZYcZl: function (_0x57df0c, _0x512f15) {
      return _0x57df0c(_0x512f15);
    }
  };
  let _0x8525c3 = null;
  if (_0x3a119c.CZOrp(_0x2bfc9c.type, _0x3a119c.vvaXE) && _0x3a119c.CZOrp(_0x2d3843.type, _0x3a119c.NDMvA) && _0x3a119c.CZOrp(_0x2d3843.info?.type, _0x3a119c.vvaXE)) {
    _0x8525c3 = _0x2bfc9c.message?.key || null;
  }
  try {
    await _0x3a119c.uGHMm(_0x138edd, "⏳");
    let _0x4a87a9;
    let _0x348c57;
    let _0x590fa4 = _0x3a119c.YcdZf;
    let _0x37669c = MAX_SECONDS;
    _0x4a87a9 = await _0x3a119c.rfiyC(downloadMedia, _0x2bfc9c.media, _0x2bfc9c.downloadType);
    if (_0x3a119c.CZOrp(_0x2d3843.type, _0x3a119c.VJAyq)) {
      _0x348c57 = await _0x3a119c.uGHMm(ttsBuffer, _0x2d3843.text);
      _0x590fa4 = _0x3a119c.KlHQt;
    } else {
      const _0x459aa3 = _0x2d3843.info;
      if (!_0x459aa3?.media) {
        throw new Error(_0x3a119c.OvbEF);
      }
      _0x348c57 = await _0x3a119c.afTmS(downloadMedia, _0x459aa3.media, _0x459aa3.downloadType);
      _0x590fa4 = _0x3a119c.tNtdC(_0x459aa3.downloadType, _0x3a119c.FzqbM) ? path.extname(_0x459aa3.media.fileName || "").slice(1) || _0x3a119c.YcdZf : _0x3a119c.CZOrp(_0x459aa3.downloadType, _0x3a119c.uywGC) ? _0x3a119c.HSgPl : _0x3a119c.rbpOy;
      _0x37669c = _0x3a119c.AtDHl(Number, _0x459aa3.media.seconds || _0x459aa3.media.duration || MAX_SECONDS);
    }
    const _0x28cbd3 = await _0x3a119c.vWXBe(toOpus, _0x348c57, _0x590fa4, _0x37669c);
    const _0x228a68 = await _0x3a119c.vWXBe(stickerFromBuffer, _0x4a87a9, _0x2bfc9c.type, _0x28cbd3.seconds);
    const _0x3f6a8d = _0x3a119c.jSGVu(require, _0x3a119c.pGlPU);
    const _0x157c2d = await _0x3a119c.CVBuy(addStickerExif, _0x228a68, _0x3f6a8d.stickerPackname || _0x3f6a8d.sticker_packname || _0x3f6a8d.packname || _0x3f6a8d.botName, _0x3f6a8d.stickerAuthor || _0x3f6a8d.sticker_author || _0x3f6a8d.author || _0x3f6a8d.botName);
    await _0x3a119c.hQSqZ(sendSoundSticker, _0x5200ac, _0x1c2125, _0x157c2d, _0x28cbd3.buffer, _0x28cbd3.seconds, _0x3cb072);
    if (_0x8525c3) {
      const _0x53e462 = await _0x3a119c.vWXBe(deleteSourceVideo, _0x5200ac, _0x1c2125, _0x8525c3);
      if (!_0x53e462) {
        console.warn(_0x3a119c.CQCSk);
      }
    }
    if (_0x289bb9) {
      _0x3a119c.afTmS(clearSelection, _0x1c2125, _0x266c54);
    }
    await _0x3a119c.uGHMm(_0x138edd, "✅");
  } catch (_0x446d5f) {
    console.error(_0x3a119c.hasNY, _0x446d5f?.stack || _0x446d5f);
    try {
      if (_0x138edd) {
        await _0x3a119c.UKocK(_0x138edd, "❌");
      }
    } catch {}
    await _0x3a119c.uGHMm(_0x6535c5, "❌ Failed to create sound sticker.\n" + _0x3a119c.ZYcZl(String, _0x446d5f?.message || _0x446d5f).slice(0, 500));
  }
}