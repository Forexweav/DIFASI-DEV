const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  exec
} = require("child_process");
const {
  promisify
} = require("util");
const execAsync = promisify(exec);
const {
  downloadMediaMessage,
  prepareWAMessageMedia,
  generateWAMessageFromContent
} = require("@whiskeysockets/baileys");
function tempFile(_0x5932c5) {
  return path.join(os.tmpdir(), "bot_" + Date.now() + "_" + Math.random().toString(36).slice(2) + "." + _0x5932c5);
}
function getMimeAndExt(_0x179c65) {
  const _0xd2e85a = _0x179c65?.imageMessage || _0x179c65?.videoMessage || _0x179c65?.audioMessage || _0x179c65?.stickerMessage;
  if (!_0xd2e85a) {
    return {
      mime: "",
      ext: "bin"
    };
  }
  const _0x2aa226 = _0xd2e85a.mimetype || "";
  if (_0x179c65?.stickerMessage) {
    return {
      mime: _0x2aa226,
      ext: "webp"
    };
  }
  if (_0x2aa226.includes("webp")) {
    return {
      mime: _0x2aa226,
      ext: "webp"
    };
  }
  if (_0x2aa226.includes("image")) {
    return {
      mime: _0x2aa226,
      ext: "jpg"
    };
  }
  if (_0x2aa226.includes("video")) {
    return {
      mime: _0x2aa226,
      ext: "mp4"
    };
  }
  if (_0x2aa226.includes("ogg") || _0x2aa226.includes("opus")) {
    return {
      mime: _0x2aa226,
      ext: "ogg"
    };
  }
  if (_0x2aa226.includes("audio")) {
    return {
      mime: _0x2aa226,
      ext: "mp3"
    };
  }
  return {
    mime: _0x2aa226,
    ext: "bin"
  };
}
function getTarget(_0x88dcd5) {
  let _0x22c485 = null;
  const _0x204bed = _0x88dcd5.message || {};
  if (_0x204bed.extendedTextMessage) {
    _0x22c485 = _0x204bed.extendedTextMessage.contextInfo;
  } else if (_0x204bed.imageMessage) {
    _0x22c485 = _0x204bed.imageMessage.contextInfo;
  } else if (_0x204bed.videoMessage) {
    _0x22c485 = _0x204bed.videoMessage.contextInfo;
  } else if (_0x204bed.audioMessage) {
    _0x22c485 = _0x204bed.audioMessage.contextInfo;
  } else if (_0x204bed.stickerMessage) {
    _0x22c485 = _0x204bed.stickerMessage.contextInfo;
  }
  const _0x4b6f0b = _0x22c485?.quotedMessage;
  if (_0x4b6f0b) {
    return {
      message: _0x4b6f0b,
      key: {
        remoteJid: _0x88dcd5.key.remoteJid,
        id: _0x22c485.stanzaId,
        participant: _0x22c485.participant,
        fromMe: false
      }
    };
  }
  return _0x88dcd5;
}
function getBinaries() {
  const _0x2b2301 = ["ffmpeg", "/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg"];
  try {
    const _0x25fbd4 = require("ffmpeg-static");
    if (_0x25fbd4) {
      _0x2b2301.push(_0x25fbd4);
    }
  } catch {}
  return [...new Set(_0x2b2301)];
}
async function runFfmpeg(_0x60818e, _0x485cda, _0x134261 = "") {
  const _0x1a2579 = [];
  for (const _0x533b6a of getBinaries()) {
    const _0x19f432 = _0x533b6a.includes("node_modules") ? "PETROL (static)" : "DIESEL (system)";
    try {
      console.log("[fire] Trying " + _0x19f432 + ": " + _0x533b6a);
      await execAsync("\"" + _0x533b6a + "\" -y -i \"" + _0x60818e + "\" " + _0x134261 + " \"" + _0x485cda + "\"", {
        timeout: 90000
      });
      console.log("[fire] ✅ Lit with " + _0x19f432);
      return _0x533b6a;
    } catch (_0x470d11) {
      const _0x36d3c4 = (_0x470d11.stderr || _0x470d11.message || "").toString().slice(0, 200);
      console.log("[fire] ❌ " + _0x19f432 + " failed: " + _0x36d3c4);
      _0x1a2579.push(_0x19f432 + ": " + _0x36d3c4);
      continue;
    }
  }
  throw new Error(_0x1a2579.join("\n"));
}
async function liquorFallback(_0x9d4a84, _0x579ec0, _0x5878e9) {
  try {
    const _0x21f2f1 = require("sharp");
    if (["s", "sticker", "toimg", "toimage", "upscale", "downscale"].includes(_0x5878e9)) {
      if (_0x5878e9 === "s" || _0x5878e9 === "sticker") {
        await _0x21f2f1(_0x9d4a84).resize(512, 512, {
          fit: "contain",
          background: {
            r: 255,
            g: 255,
            b: 255,
            alpha: 0
          }
        }).webp({
          quality: 80
        }).toFile(_0x579ec0);
      } else if (_0x5878e9 === "upscale") {
        await _0x21f2f1(_0x9d4a84).resize(1024, null, {
          withoutEnlargement: false
        }).toFile(_0x579ec0);
      } else {
        await _0x21f2f1(_0x9d4a84).webp({
          quality: 80
        }).toFile(_0x579ec0);
      }
      console.log("[fire] ✅ Lit with LIQUOR (sharp)");
      return true;
    }
    return false;
  } catch (_0x3fe57c) {
    console.log("[fire] ❌ Liquor failed:", _0x3fe57c.message.slice(0, 100));
    return false;
  }
}
function getCommandArgs(_0x118ba0, _0x14a0a3 = {}, _0x2a1c28 = "jpg") {
  const _0x2b2606 = (_0x118ba0 || "").toLowerCase();
  if (_0x2b2606 === "s" || _0x2b2606 === "sticker" || _0x2b2606 === "st") {
    if (_0x2a1c28 === "mp4" || _0x2a1c28 === "webp" || _0x2a1c28 === "gif") {
      return {
        args: "-vf scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=white -loop 0 -preset default -an -vsync 0 -t 6",
        outExt: "webp",
        mimetype: "image/webp"
      };
    }
    return {
      args: "-vf scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=white -loop 0 -preset default -an -vsync 0",
      outExt: "webp",
      mimetype: "image/webp"
    };
  }
  if (_0x2b2606 === "toimg" || _0x2b2606 === "toimage" || _0x2b2606 === "tophoto") {
    return {
      args: "-vf scale=512:-1",
      outExt: "png",
      mimetype: "image/png"
    };
  }
  if (_0x2b2606 === "tomp3" || _0x2b2606 === "toaudio" || _0x2b2606 === "tomp3audio") {
    return {
      args: "-vn -map 0:a:0 -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero",
      outExt: "ogg",
      mimetype: "audio/ogg; codecs=opus"
    };
  }
  if (_0x2b2606 === "tovideo" || _0x2b2606 === "tomp4" || _0x2b2606 === "togif") {
    return {
      args: "-c:v libx264 -pix_fmt yuv420p",
      outExt: "mp4",
      mimetype: "video/mp4"
    };
  }
  if (_0x2b2606 === "tovoice" || _0x2b2606 === "toppt" || _0x2b2606 === "tovn") {
    return {
      args: "-vn -c:a libopus -b:a 64k",
      outExt: "ogg",
      mimetype: "audio/ogg; codecs=opus"
    };
  }
  if (_0x2b2606 === "compress" || _0x2b2606 === "downscale" || _0x2b2606 === "small") {
    if (_0x2a1c28 === "mp4") {
      return {
        args: "-vf scale=640:-1 -crf 28 -preset veryfast -c:a aac",
        outExt: "mp4",
        mimetype: "video/mp4"
      };
    }
    return {
      args: "-vf scale=640:-1",
      outExt: "jpg",
      mimetype: "image/jpeg"
    };
  }
  if (_0x2b2606 === "upscale" || _0x2b2606 === "enhance") {
    return {
      args: "-vf scale=1024:-1:flags=lanczos",
      outExt: _0x2a1c28 === "mp4" ? "mp4" : "png",
      mimetype: _0x2a1c28 === "mp4" ? "video/mp4" : "image/png"
    };
  }
  if (_0x2b2606 === "trim" || _0x2b2606 === "cut") {
    const _0x35da0c = _0x14a0a3.start || "0";
    const _0x3cf48c = _0x14a0a3.duration || _0x14a0a3.seconds || "5";
    return {
      args: "-ss " + _0x35da0c + " -t " + _0x3cf48c + " -c copy",
      outExt: _0x2a1c28,
      mimetype: "video/mp4"
    };
  }
  if (_0x14a0a3.args) {
    return {
      args: _0x14a0a3.args,
      outExt: _0x14a0a3.ext || "webp",
      mimetype: _0x14a0a3.mimetype || "image/webp"
    };
  }
  return {
    args: "",
    outExt: "webp",
    mimetype: "image/webp"
  };
}
async function processMedia(_0xb15486, _0x596a60, _0x569c74 = {}) {
  const {
    sock: _0x377e56,
    msg: _0x102b0b,
    reply: _0x56a21a
  } = _0xb15486;
  const _0x1a1437 = getTarget(_0x102b0b);
  let _0x29d2ae;
  try {
    _0x29d2ae = await downloadMediaMessage(_0x1a1437, "buffer", {}, {
      logger: console
    });
  } catch (_0x11e9b5) {
    await _0x56a21a("❌ Please reply to a valid image, video, audio, or sticker.");
    return null;
  }
  const {
    ext: _0x3268e1
  } = getMimeAndExt(_0x1a1437.message);
  const {
    args: _0x4d3eb1,
    outExt: _0x1e0ebd,
    mimetype: _0x138bff
  } = getCommandArgs(_0x596a60, _0x569c74, _0x3268e1);
  await _0x56a21a("⏳ Converting locally...");
  const _0x3b160d = tempFile(_0x3268e1);
  const _0x3a5699 = tempFile(_0x1e0ebd);
  fs.writeFileSync(_0x3b160d, _0x29d2ae);
  try {
    await runFfmpeg(_0x3b160d, _0x3a5699, _0x4d3eb1);
    const _0x10d3cc = fs.statSync(_0x3a5699);
    if (_0x10d3cc.size === 0) {
      throw new Error("Output file is empty (0 bytes). The source video might not have an audio track.");
    }
    const _0x172558 = fs.readFileSync(_0x3a5699);
    return {
      buffer: _0x172558,
      mimetype: _0x138bff,
      url: null
    };
  } catch (_0x138a48) {
    console.error("[convertStudio] ffmpeg failed, trying liquor:", _0x138a48.message);
    const _0x49bc4e = await liquorFallback(_0x3b160d, _0x3a5699, _0x596a60);
    if (_0x49bc4e) {
      const _0x126fb8 = fs.readFileSync(_0x3a5699);
      return {
        buffer: _0x126fb8,
        mimetype: _0x138bff,
        url: null
      };
    }
    console.error("[convertStudio] All failed:", _0x138a48.message);
    await _0x56a21a("❌ Conversion failed:\n" + _0x138a48.message.slice(0, 300));
    return null;
  } finally {
    try {
      fs.unlinkSync(_0x3b160d);
    } catch {}
    try {
      fs.unlinkSync(_0x3a5699);
    } catch {}
  }
}
async function sendSoundSticker(_0xcfd623, _0x49bd8a, _0x2c1917, _0x521255, _0x407024, _0xc4d5c2) {
  const _0x15c2d4 = {
    upload: _0xcfd623.waUploadToServer,
    logger: console
  };
  const [_0xdaaba3, _0x15944b] = await Promise.all([prepareWAMessageMedia({
    sticker: _0x2c1917,
    mimetype: "image/webp"
  }, _0x15c2d4), prepareWAMessageMedia({
    audio: _0x521255,
    mimetype: "audio/ogg; codecs=opus",
    ptt: false,
    seconds: _0x407024
  }, _0x15c2d4)]);
  const _0x3f0a58 = {
    ..._0xdaaba3.stickerMessage,
    isAnimated: true,
    audioMessage: _0x15944b.audioMessage
  };
  const _0x2b361d = generateWAMessageFromContent(_0x49bd8a, {
    stickerMessage: _0x3f0a58
  }, {
    userJid: _0xcfd623.user?.id,
    quoted: _0xc4d5c2
  });
  await _0xcfd623.relayMessage(_0x49bd8a, _0x2b361d.message, {
    messageId: _0x2b361d.key.id
  });
  return _0x2b361d;
}
async function generateTTS(_0x182b7f) {
  const _0x3e67bb = require("google-tts-api");
  const _0x53f6af = require("axios");
  const _0x5d4543 = _0x3e67bb.getAudioUrl(_0x182b7f, {
    lang: "en",
    slow: false,
    host: "https://translate.google.com"
  });
  const _0x37762c = await _0x53f6af.get(_0x5d4543, {
    responseType: "arraybuffer"
  });
  const _0x1d980d = Buffer.from(_0x37762c.data);
  const _0xfebd0 = tempFile("mp3");
  const _0x338a60 = tempFile("ogg");
  fs.writeFileSync(_0xfebd0, _0x1d980d);
  await runFfmpeg(_0xfebd0, _0x338a60, "-vn -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero");
  const _0xf7220c = fs.readFileSync(_0x338a60);
  try {
    fs.unlinkSync(_0xfebd0);
  } catch {}
  try {
    fs.unlinkSync(_0x338a60);
  } catch {}
  return _0xf7220c;
}
async function extractAudioToOpus(_0x5785d7) {
  const _0xeb5aa5 = tempFile("bin");
  const _0x57c4fb = tempFile("ogg");
  fs.writeFileSync(_0xeb5aa5, _0x5785d7);
  await runFfmpeg(_0xeb5aa5, _0x57c4fb, "-vn -c:a libopus -b:a 64k -ar 48000 -ac 1 -avoid_negative_ts make_zero");
  const _0x4bbb4e = fs.readFileSync(_0x57c4fb);
  try {
    fs.unlinkSync(_0xeb5aa5);
  } catch {}
  try {
    fs.unlinkSync(_0x57c4fb);
  } catch {}
  return _0x4bbb4e;
}
async function uploadToUguu(_0x71be97, _0x2a55ff) {
  throw new Error("Uguu removed - local only now");
}
async function downloadFromUguu(_0x1f54e7) {
  throw new Error("Uguu removed - local only now");
}
module.exports = {
  processMedia: processMedia,
  uploadToUguu: uploadToUguu,
  downloadFromUguu: downloadFromUguu,
  sendSoundSticker: sendSoundSticker,
  getTarget: getTarget,
  getMimeAndExt: getMimeAndExt,
  generateTTS: generateTTS,
  extractAudioToOpus: extractAudioToOpus
};