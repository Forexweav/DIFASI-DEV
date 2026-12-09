'use strict';

const {
  randomBytes
} = require("crypto");
const fs = require("fs");
const path = require("path");
const ffmpeg = require("fluent-ffmpeg");
const {
  downloadMediaMessage,
  generateWAMessageFromContent,
  prepareWAMessageMedia,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
const hasNonNullishProperty = (_0x17db94, _0x3110a4) => _0x17db94 != null && typeof _0x17db94 === "object" && _0x3110a4 in _0x17db94 && _0x17db94[_0x3110a4] != null;
const STATUS_SOURCE_BY_TYPE = {
  imageMessage: "IMAGE",
  videoMessage: "VIDEO",
  audioMessage: "AUDIO"
};
function buildContextInfo(_0x5efed9, _0xa67942, _0x32cdc6 = {}) {
  return {
    forwardingScore: 0,
    featureEligibilities: {
      canBeReshared: true,
      canReceiveMultiReact: true
    },
    statusSourceType: _0xa67942,
    statusAttributions: [{
      type: "GROUP_STATUS",
      groupStatus: {
        authorJid: _0x5efed9
      }
    }],
    isGroupStatus: true,
    ..._0x32cdc6
  };
}
function buildTextStatus(_0x4a55a1, _0x36b050) {
  const _0x433737 = randomBytes(32);
  const _0x105d5e = {
    extendedTextMessage: {
      text: _0x36b050.text,
      textArgb: _0x36b050.textArgb ?? 4294967295,
      backgroundArgb: _0x36b050.backgroundArgb ?? 4283864831,
      font: _0x36b050.font || "SYSTEM",
      previewType: _0x36b050.previewType || "NONE",
      inviteLinkGroupTypeV2: "DEFAULT",
      contextInfo: buildContextInfo(_0x4a55a1, "TEXT")
    }
  };
  return {
    messageContextInfo: {
      messageSecret: _0x433737
    },
    groupStatusMessageV2: {
      message: {
        ..._0x105d5e,
        messageContextInfo: {
          messageSecret: _0x433737
        }
      }
    }
  };
}
async function buildMediaStatus(_0x45c0c9, _0x36ecd0, _0x2101db) {
  const _0xc64a74 = ["image", "video", "audio"];
  const _0x29fc53 = _0xc64a74.find(_0xb9b464 => hasNonNullishProperty(_0x2101db, _0xb9b464));
  if (!_0x29fc53) {
    throw new Error("buildMediaStatus: no valid media content");
  }
  const _0x3764e7 = {
    [_0x29fc53]: _0x2101db[_0x29fc53]
  };
  if (_0x29fc53 === "audio") {
    _0x3764e7.mimetype = _0x2101db.mimetype || "audio/ogg; codecs=opus";
    _0x3764e7.ptt = _0x2101db.ptt ?? true;
  } else {
    if (_0x2101db.caption) {
      _0x3764e7.caption = _0x2101db.caption;
    }
    if (_0x29fc53 === "video") {
      _0x3764e7.gifPlayback = _0x2101db.gifPlayback ?? false;
    }
  }
  const _0x21a4b6 = await prepareWAMessageMedia(_0x3764e7, {
    upload: _0x45c0c9.waUploadToServer
  });
  const _0x186028 = _0x29fc53 + "Message";
  const _0x3d4901 = _0x21a4b6[_0x186028];
  const _0x212ef5 = _0x29fc53 !== "audio" ? {
    pairedMediaType: "NOT_PAIRED_MEDIA"
  } : {};
  _0x3d4901.contextInfo = buildContextInfo(_0x36ecd0, STATUS_SOURCE_BY_TYPE[_0x186028], _0x212ef5);
  if (_0x29fc53 === "audio") {
    _0x3d4901.backgroundArgb = 4283864831;
    _0x3d4901.backgroundColor = "#5696FF";
  }
  return {
    [_0x186028]: _0x3d4901
  };
}
async function sendGroupStatus(_0x1a824d, _0x2d3f51, _0xcf192b, _0xbb5e5e = {}) {
  const _0x237719 = _0xbb5e5e.senderJid || jidNormalizedUser(_0x1a824d.user?.lid || _0x1a824d.user?.id || "");
  if (!_0x237719) {
    throw new Error("sendGroupStatus: cannot resolve sender JID");
  }
  let _0x2bb1d6;
  if (hasNonNullishProperty(_0xcf192b, "text")) {
    _0x2bb1d6 = buildTextStatus(_0x237719, _0xcf192b);
  } else {
    _0x2bb1d6 = await buildMediaStatus(_0x1a824d, _0x237719, _0xcf192b);
  }
  const _0x19923c = generateWAMessageFromContent(_0x2d3f51, _0x2bb1d6, {
    userJid: _0x237719,
    quoted: _0xbb5e5e.quoted
  });
  await _0x1a824d.relayMessage(_0x2d3f51, _0x19923c.message, {
    messageId: _0x19923c.key.id
  });
  return _0x19923c;
}
function tmpFile(_0xea3d0f) {
  const _0x4dba60 = process.env.TMPDIR || path.join(process.cwd(), "tmp");
  if (!fs.existsSync(_0x4dba60)) {
    fs.mkdirSync(_0x4dba60, {
      recursive: true
    });
  }
  return path.join(_0x4dba60, "tog_" + Date.now() + "_" + Math.random().toString(36).slice(2) + "." + _0xea3d0f);
}
function probe(_0x3d35f7) {
  return new Promise((_0x46206e, _0x430bac) => {
    ffmpeg.ffprobe(_0x3d35f7, (_0x270cd7, _0x527d0c) => _0x270cd7 ? _0x430bac(_0x270cd7) : _0x46206e(_0x527d0c));
  });
}
async function stickerToImage(_0x5a3829) {
  const _0x19d46b = tmpFile("webp");
  const _0x301c3d = tmpFile("png");
  fs.writeFileSync(_0x19d46b, _0x5a3829);
  try {
    await new Promise((_0x1471ce, _0x4e98db) => {
      ffmpeg(_0x19d46b).outputOptions(["-frames:v", "1", "-pix_fmt", "rgba"]).on("end", _0x1471ce).on("error", _0x4e98db).save(_0x301c3d);
    });
    return fs.readFileSync(_0x301c3d);
  } finally {
    try {
      fs.unlinkSync(_0x19d46b);
    } catch {}
    try {
      fs.unlinkSync(_0x301c3d);
    } catch {}
  }
}
async function normalizeVideo(_0x335e0b) {
  const _0x1f585a = tmpFile("mp4");
  const _0x20be21 = tmpFile("mp4");
  fs.writeFileSync(_0x1f585a, _0x335e0b);
  try {
    let _0x2369a5 = 0;
    try {
      const _0xa82ab4 = await probe(_0x1f585a);
      _0x2369a5 = parseFloat(_0xa82ab4.format.duration || 0);
    } catch {}
    const _0x507715 = _0x2369a5 > 0 && _0x2369a5 <= 29.8 ? 60 : 30;
    const _0x293fb1 = "scale='min(1920,iw)':'min(1080,ih)':force_original_aspect_ratio=decrease";
    await new Promise((_0x4b1c52, _0x2613c6) => {
      ffmpeg(_0x1f585a).videoFilters(_0x293fb1).outputOptions(["-r", String(_0x507715), "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:v", "libx264", "-preset", "veryfast", "-crf", "23", "-c:a", "aac", "-b:a", "128k"]).on("end", _0x4b1c52).on("error", _0x2613c6).save(_0x20be21);
    });
    return fs.readFileSync(_0x20be21);
  } finally {
    try {
      fs.unlinkSync(_0x1f585a);
    } catch {}
    try {
      fs.unlinkSync(_0x20be21);
    } catch {}
  }
}
async function normalizeAudio(_0x1ec219, _0x12d805) {
  const _0x516f6c = _0x12d805?.includes("mp4") ? "m4a" : "ogg";
  const _0x5525da = tmpFile(_0x516f6c);
  const _0x3cc2df = tmpFile("ogg");
  fs.writeFileSync(_0x5525da, _0x1ec219);
  try {
    await new Promise((_0x552e83, _0x1be545) => {
      ffmpeg(_0x5525da).outputOptions(["-t", "119", "-c:a", "libopus", "-b:a", "64k", "-ar", "48000", "-ac", "1"]).on("end", _0x552e83).on("error", _0x1be545).save(_0x3cc2df);
    });
    return fs.readFileSync(_0x3cc2df);
  } finally {
    try {
      fs.unlinkSync(_0x5525da);
    } catch {}
    try {
      fs.unlinkSync(_0x3cc2df);
    } catch {}
  }
}
function unwrap(_0x403d00) {
  if (!_0x403d00) {
    return {
      type: null,
      inner: null
    };
  }
  const _0x10adc0 = Object.keys(_0x403d00).find(_0x38f418 => _0x38f418 !== "messageContextInfo");
  if (!_0x10adc0) {
    return {
      type: null,
      inner: null
    };
  }
  const _0x1567fd = ["viewOnceMessageV2", "viewOnceMessage", "viewOnceMessageV2Extension", "ephemeralMessage", "documentWithCaptionMessage"];
  if (_0x1567fd.includes(_0x10adc0)) {
    const _0x5ea55e = _0x403d00[_0x10adc0].message;
    const _0x8f84aa = unwrap(_0x5ea55e);
    if (_0x8f84aa.type) {
      return _0x8f84aa;
    } else {
      return {
        type: _0x10adc0,
        inner: _0x5ea55e
      };
    }
  }
  return {
    type: _0x10adc0,
    inner: _0x403d00
  };
}
module.exports = async _0x11fe31 => {
  const {
    sock: _0x5b4389,
    msg: _0x41affb,
    jid: _0x268fc4,
    reply: _0x2066e5,
    args: _0x4cb088,
    quoted: _0x3fa5b6,
    react: _0x5ab9da
  } = _0x11fe31;
  let _0x1710c5 = _0x268fc4;
  let _0x432d46 = [..._0x4cb088];
  if (_0x4cb088[0]?.endsWith("@g.us")) {
    _0x1710c5 = _0x4cb088[0];
    _0x432d46 = _0x4cb088.slice(1);
  }
  if (!_0x1710c5.endsWith("@g.us")) {
    return _0x2066e5("❌ Use in a group or provide a group JID.");
  }
  const _0x1f3d72 = _0x432d46.join(" ").trim();
  await _0x5ab9da("⏳");
  if (!_0x3fa5b6?.message) {
    try {
      await sendGroupStatus(_0x5b4389, _0x1710c5, {
        text: _0x1f3d72 || "Group Status"
      });
      await _0x5ab9da("✅");
      return _0x2066e5("✅ Text status posted");
    } catch (_0x1c4611) {
      console.error("[TOGSTATUS]", _0x1c4611);
      await _0x5ab9da("❌");
      return _0x2066e5("❌ " + _0x1c4611.message);
    }
  }
  const {
    type: _0x41684b,
    inner: _0x42ecaf
  } = unwrap(_0x3fa5b6.message);
  if (!_0x41684b) {
    await _0x5ab9da("❌");
    return _0x2066e5("❌ Unsupported quoted content");
  }
  try {
    let _0x24750c = null;
    if (_0x41684b === "extendedTextMessage" || _0x41684b === "conversation") {
      const _0x34e700 = _0x42ecaf[_0x41684b]?.text || _0x42ecaf.conversation || _0x1f3d72 || "Group Status";
      _0x24750c = {
        text: _0x34e700
      };
    } else if (_0x41684b === "stickerMessage") {
      const _0x5567b7 = await downloadMediaMessage({
        key: _0x3fa5b6.key,
        message: _0x42ecaf
      }, "buffer", {}, {
        logger: _0x5b4389.logger || console,
        reuploadRequest: _0x5b4389.updateMediaMessage
      });
      if (!_0x5567b7?.length) {
        throw new Error("Empty sticker buffer");
      }
      const _0x2b7328 = await stickerToImage(_0x5567b7);
      _0x24750c = {
        image: _0x2b7328,
        caption: _0x1f3d72 || undefined
      };
    } else if (_0x41684b === "imageMessage") {
      const _0x281059 = await downloadMediaMessage({
        key: _0x3fa5b6.key,
        message: _0x42ecaf
      }, "buffer", {}, {
        logger: _0x5b4389.logger || console,
        reuploadRequest: _0x5b4389.updateMediaMessage
      });
      if (!_0x281059?.length) {
        throw new Error("Empty image buffer");
      }
      _0x24750c = {
        image: _0x281059,
        caption: _0x1f3d72 || undefined
      };
    } else if (_0x41684b === "videoMessage") {
      const _0x4e9932 = await downloadMediaMessage({
        key: _0x3fa5b6.key,
        message: _0x42ecaf
      }, "buffer", {}, {
        logger: _0x5b4389.logger || console,
        reuploadRequest: _0x5b4389.updateMediaMessage
      });
      if (!_0x4e9932?.length) {
        throw new Error("Empty video buffer");
      }
      const _0x406d28 = await normalizeVideo(_0x4e9932);
      _0x24750c = {
        video: _0x406d28,
        caption: _0x1f3d72 || undefined
      };
    } else if (_0x41684b === "audioMessage") {
      const _0xe6bb26 = await downloadMediaMessage({
        key: _0x3fa5b6.key,
        message: _0x42ecaf
      }, "buffer", {}, {
        logger: _0x5b4389.logger || console,
        reuploadRequest: _0x5b4389.updateMediaMessage
      });
      if (!_0xe6bb26?.length) {
        throw new Error("Empty audio buffer");
      }
      const _0x3d9300 = await normalizeAudio(_0xe6bb26, _0x42ecaf.audioMessage?.mimetype);
      _0x24750c = {
        audio: _0x3d9300,
        mimetype: "audio/ogg; codecs=opus",
        ptt: true
      };
    } else if (_0x41684b === "documentMessage") {
      const _0x1acb72 = _0x42ecaf.documentMessage;
      const _0x1f7674 = _0x1acb72.mimetype || "";
      const _0x44d2b2 = await downloadMediaMessage({
        key: _0x3fa5b6.key,
        message: _0x42ecaf
      }, "buffer", {}, {
        logger: _0x5b4389.logger || console,
        reuploadRequest: _0x5b4389.updateMediaMessage
      });
      if (!_0x44d2b2?.length) {
        throw new Error("Empty document buffer");
      }
      if (_0x1f7674.startsWith("image/")) {
        _0x24750c = {
          image: _0x44d2b2,
          caption: _0x1f3d72 || undefined
        };
      } else if (_0x1f7674.startsWith("video/")) {
        const _0x39c2a0 = await normalizeVideo(_0x44d2b2);
        _0x24750c = {
          video: _0x39c2a0,
          caption: _0x1f3d72 || undefined
        };
      } else if (_0x1f7674.startsWith("audio/")) {
        const _0x5e89d8 = await normalizeAudio(_0x44d2b2, _0x1f7674);
        _0x24750c = {
          audio: _0x5e89d8,
          mimetype: "audio/ogg; codecs=opus",
          ptt: true
        };
      } else {
        throw new Error("Unsupported document type: " + _0x1f7674);
      }
    } else {
      throw new Error("Unsupported: " + _0x41684b);
    }
    await sendGroupStatus(_0x5b4389, _0x1710c5, _0x24750c);
    await _0x5ab9da("✅");
    return _0x2066e5("✅ " + _0x41684b.replace("Message", "") + " status posted");
  } catch (_0x11125f) {
    console.error("[TOGSTATUS]", _0x11125f);
    await _0x5ab9da("❌");
    return _0x2066e5("❌ " + _0x11125f.message);
  }
};