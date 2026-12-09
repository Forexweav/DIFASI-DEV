'use strict';

const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const {
  spawn
} = require("child_process");
const webpmux = require("node-webpmux");
const googleTTS = require("google-tts-api");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const webp = webpmux.default || webpmux;
const MAX_SECONDS = 15;
const WATERMARK_TEXT = "@Abe Amm";
const STICKER_PACK_NAME = "ᝰ𝓐𝓫𝓮 𝓐𝓶𝓶⟿";
const STICKER_TARGET = 409600;
const PASSTHROUGH_CAP = 409600;
const SHRINK_QUALITIES = [42, 32, 24, 16, 10, 5];
function tempFile(_0x375827) {
  return path.join(os.tmpdir(), "vanguard_sa_" + crypto.randomBytes(6).toString("hex") + "." + _0x375827);
}
function getBinaries() {
  const _0x277ee6 = ["ffmpeg", "/usr/bin/ffmpeg", "/usr/local/bin/ffmpeg"];
  try {
    const _0x77cd58 = require("ffmpeg-static");
    if (_0x77cd58) {
      _0x277ee6.push(_0x77cd58);
    }
  } catch {}
  return [...new Set(_0x277ee6)];
}
async function runFfmpeg(_0xab0e84) {
  const _0x564108 = [];
  for (const _0x44fbcc of getBinaries()) {
    try {
      const _0xf0dbe9 = await new Promise((_0xb7c79a, _0xa968e8) => {
        const _0x2a5419 = spawn(_0x44fbcc, _0xab0e84, {
          stdio: ["ignore", "ignore", "pipe"]
        });
        let _0x14d1e3 = "";
        _0x2a5419.stderr.on("data", _0x523519 => {
          _0x14d1e3 += _0x523519.toString();
        });
        _0x2a5419.on("error", _0xa968e8);
        _0x2a5419.on("close", _0x3e18e3 => _0x3e18e3 === 0 ? _0xb7c79a(_0x14d1e3) : _0xa968e8(new Error(_0x14d1e3.slice(-500) || "Exit code " + _0x3e18e3)));
      });
      return _0xf0dbe9;
    } catch (_0x530f0c) {
      _0x564108.push(_0x44fbcc + ": " + _0x530f0c.message);
    }
  }
  throw new Error("All ffmpeg attempts failed:\n" + _0x564108.join("\n"));
}
async function downloadMedia(_0x1ef791, _0x3408cc) {
  if (!_0x1ef791) {
    throw new Error("The selected media is no longer available.");
  }
  const _0x4ee24a = await downloadContentFromMessage(_0x1ef791, _0x3408cc);
  const _0x3ea763 = [];
  for await (const _0xd9aaed of _0x4ee24a) {
    _0x3ea763.push(_0xd9aaed);
  }
  const _0x4144d2 = Buffer.concat(_0x3ea763);
  if (!_0x4144d2.length) {
    throw new Error("Downloaded media is empty.");
  }
  return _0x4144d2;
}
async function ttsBuffer(_0x43ee0a) {
  const _0x4ec812 = String(_0x43ee0a || "").trim();
  if (!_0x4ec812) {
    throw new Error("Enter text after .sa to generate speech.");
  }
  if (_0x4ec812.length > 200) {
    throw new Error("Text-to-speech is limited to 200 characters.");
  }
  const _0x1c364e = await googleTTS.getAudioBase64(_0x4ec812, {
    lang: "en",
    slow: false,
    host: "https://translate.google.com"
  });
  return Buffer.from(_0x1c364e, "base64");
}
async function toOpus(_0x1301c5, _0x422fc2 = "bin", _0x5f0917 = MAX_SECONDS) {
  const _0x48def3 = tempFile(_0x422fc2);
  const _0x51fde4 = tempFile("ogg");
  fs.writeFileSync(_0x48def3, _0x1301c5);
  try {
    const _0x3f0bae = Math.min(MAX_SECONDS, Math.max(1, Number(_0x5f0917) || MAX_SECONDS));
    const _0x5565b5 = ["-y", "-i", _0x48def3, "-map", "0:a:0", "-vn", "-t", String(_0x3f0bae), "-c:a", "libopus", "-b:a", "48k", "-vbr", "on", "-compression_level", "10", "-application", "audio", "-ac", "2", "-ar", "48000", "-f", "ogg", _0x51fde4];
    let _0x29793b;
    try {
      _0x29793b = await runFfmpeg(_0x5565b5);
    } catch (_0x62ced6) {
      throw new Error("Audio extraction failed. The video/image may not have an audio track.");
    }
    const _0x220760 = fs.readFileSync(_0x51fde4);
    if (_0x220760.length < 1000) {
      throw new Error("Extracted audio is too small or empty. The source may not have sound.");
    }
    const _0x2c145f = _0x29793b.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/i);
    const _0x2c187f = _0x2c145f ? Number(_0x2c145f[1]) * 3600 + Number(_0x2c145f[2]) * 60 + Number(_0x2c145f[3]) : _0x3f0bae;
    return {
      buffer: _0x220760,
      seconds: Math.max(1, Math.min(MAX_SECONDS, Math.ceil(_0x2c187f || _0x3f0bae)))
    };
  } finally {
    for (const _0x39964a of [_0x48def3, _0x51fde4]) {
      try {
        fs.unlinkSync(_0x39964a);
      } catch {}
    }
  }
}
async function imageToAnimatedWebp(_0xa62282, _0x2715cf) {
  const _0x209565 = tempFile("img");
  const _0x23d075 = tempFile("webp");
  fs.writeFileSync(_0x209565, _0xa62282);
  try {
    const _0x48098e = Math.min(MAX_SECONDS, Math.max(1, Number(_0x2715cf) || MAX_SECONDS));
    const _0x4204b5 = "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=0x00000000,drawtext=text='" + WATERMARK_TEXT + "':fontcolor=white@0.40:fontsize=38:x=(w-text_w)/2:y=(h-text_h)/2+75";
    try {
      await runFfmpeg(["-y", "-i", _0x209565, "-vf", _0x4204b5, "-c:v", "libwebp", "-lossless", "0", "-q:v", "45", _0x23d075]);
    } catch (_0x3abe87) {
      const _0x26f835 = "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:-1:-1:color=0x00000000";
      await runFfmpeg(["-y", "-i", _0x209565, "-vf", _0x26f835, "-c:v", "libwebp", "-lossless", "0", "-q:v", "45", _0x23d075]);
    }
    const _0x1cf9d9 = fs.readFileSync(_0x23d075);
    const _0x37cb96 = _0x48098e * 1000;
    const _0x5beb0a = Math.floor(_0x37cb96 / 2);
    const _0x3e1450 = _0x37cb96 - _0x5beb0a;
    const _0x560a93 = await webp.Image.generateFrame({
      buffer: _0x1cf9d9,
      delay: _0x5beb0a
    });
    const _0x1a1f4b = await webp.Image.generateFrame({
      buffer: _0x1cf9d9,
      delay: _0x3e1450
    });
    const _0x2a43af = await webp.Image.save(null, {
      width: 512,
      height: 512,
      frames: [_0x560a93, _0x1a1f4b],
      loops: 0,
      bgColor: [0, 0, 0, 0]
    });
    if (_0x2a43af.length > STICKER_TARGET) {
      throw new Error("Sticker is too large (" + Math.ceil(_0x2a43af.length / 1024) + " KB), target ≤ " + Math.floor(STICKER_TARGET / 1024) + " KB.");
    }
    return _0x2a43af;
  } finally {
    try {
      fs.unlinkSync(_0x209565);
    } catch {}
    try {
      fs.unlinkSync(_0x23d075);
    } catch {}
  }
}
async function videoToWebp(_0x33625e) {
  const _0x131968 = tempFile("mp4");
  const _0x1bc21d = tempFile("webp");
  fs.writeFileSync(_0x131968, _0x33625e);
  try {
    const _0x238ecd = [{
      fps: 15,
      quality: 42,
      scale: 320
    }, {
      fps: 15,
      quality: 36,
      scale: 288
    }, {
      fps: 15,
      quality: 30,
      scale: 256
    }, {
      fps: 15,
      quality: 24,
      scale: 224
    }, {
      fps: 12,
      quality: 30,
      scale: 320
    }, {
      fps: 12,
      quality: 24,
      scale: 288
    }, {
      fps: 10,
      quality: 24,
      scale: 320
    }, {
      fps: 10,
      quality: 20,
      scale: 288
    }, {
      fps: 8,
      quality: 20,
      scale: 320
    }, {
      fps: 8,
      quality: 16,
      scale: 256
    }, {
      fps: 6,
      quality: 14,
      scale: 256
    }, {
      fps: 5,
      quality: 12,
      scale: 224
    }, {
      fps: 4,
      quality: 10,
      scale: 224
    }, {
      fps: 3,
      quality: 8,
      scale: 192
    }, {
      fps: 2,
      quality: 6,
      scale: 192
    }, {
      fps: 1,
      quality: 4,
      scale: 160
    }];
    let _0x59ff24 = 0;
    for (const _0x22d657 of _0x238ecd) {
      try {
        fs.unlinkSync(_0x1bc21d);
      } catch {}
      const _0x26a1c1 = "fps=" + _0x22d657.fps + ",scale=" + _0x22d657.scale + ":" + _0x22d657.scale + ":force_original_aspect_ratio=decrease,pad=" + _0x22d657.scale + ":" + _0x22d657.scale + ":(ow-iw)/2:(oh-ih)/2:color=0x00000000";
      const _0x16b227 = ["-y", "-i", _0x131968, "-t", String(MAX_SECONDS), "-an", "-vf", _0x26a1c1, "-loop", "0", "-vcodec", "libwebp", "-lossless", "0", "-q:v", String(_0x22d657.quality), "-compression_level", "6", "-preset", "default", _0x1bc21d];
      try {
        await runFfmpeg(_0x16b227);
      } catch (_0x1933cc) {
        continue;
      }
      if (fs.existsSync(_0x1bc21d)) {
        _0x59ff24 = fs.statSync(_0x1bc21d).size;
        if (_0x59ff24 <= STICKER_TARGET) {
          const _0x59fba1 = fs.readFileSync(_0x1bc21d);
          if (_0x59fba1.length) {
            return _0x59fba1;
          }
        }
      }
    }
    throw new Error("Video sticker is still too large (" + Math.ceil(_0x59ff24 / 1024) + " KB), target ≤ " + Math.floor(STICKER_TARGET / 1024) + " KB.");
  } finally {
    try {
      fs.unlinkSync(_0x131968);
    } catch {}
    try {
      fs.unlinkSync(_0x1bc21d);
    } catch {}
  }
}
async function shrinkWebp(_0x5883f9, _0x5f04ec) {
  const _0x14bcbc = tempFile("webp");
  const _0x5f3c8 = tempFile("webp");
  fs.writeFileSync(_0x14bcbc, _0x5883f9);
  try {
    let _0x4c8af1 = 0;
    for (const _0x569d7b of SHRINK_QUALITIES) {
      try {
        fs.unlinkSync(_0x5f3c8);
      } catch {}
      try {
        await runFfmpeg(["-y", "-i", _0x14bcbc, "-c:v", "libwebp", "-lossless", "0", "-q:v", String(_0x569d7b), "-compression_level", "6", "-preset", "default", _0x5f3c8]);
      } catch {
        continue;
      }
      if (!fs.existsSync(_0x5f3c8)) {
        continue;
      }
      _0x4c8af1 = fs.statSync(_0x5f3c8).size;
      if (_0x4c8af1 <= _0x5f04ec) {
        return fs.readFileSync(_0x5f3c8);
      }
    }
    throw new Error("Source sticker is too large (" + Math.ceil(_0x4c8af1 / 1024) + " KB) " + ("and could not be shrunk below " + Math.floor(_0x5f04ec / 1024) + " KB."));
  } finally {
    try {
      fs.unlinkSync(_0x14bcbc);
    } catch {}
    try {
      fs.unlinkSync(_0x5f3c8);
    } catch {}
  }
}
async function stickerFromBuffer(_0x4662ea, _0x5cc925, _0x9da5b3) {
  if (_0x5cc925 === "video") {
    return videoToWebp(_0x4662ea);
  }
  if (_0x5cc925 === "sticker") {
    if (_0x4662ea.length <= PASSTHROUGH_CAP) {
      return _0x4662ea;
    }
    return shrinkWebp(_0x4662ea, PASSTHROUGH_CAP);
  }
  return imageToAnimatedWebp(_0x4662ea, _0x9da5b3);
}
function addStickerExif(_0x8e64eb, _0x1912ae, _0x351b46) {
  return new Promise(async (_0x298223, _0x4eca83) => {
    const _0x4a24df = tempFile("webp");
    const _0x386b4b = tempFile("webp");
    try {
      fs.writeFileSync(_0x4a24df, _0x8e64eb);
      const _0x1c2b6d = new webp.Image();
      const _0x51dcb9 = {
        "sticker-pack-id": (_0x1912ae || STICKER_PACK_NAME) + "-" + crypto.randomBytes(4).toString("hex"),
        "sticker-pack-name": _0x1912ae || STICKER_PACK_NAME,
        "sticker-pack-publisher": _0x351b46 || STICKER_PACK_NAME,
        emojis: ["🔊"]
      };
      const _0x1fc16b = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
      const _0x329618 = Buffer.from(JSON.stringify(_0x51dcb9), "utf8");
      const _0x2f6b01 = Buffer.concat([_0x1fc16b, _0x329618]);
      _0x2f6b01.writeUIntLE(_0x329618.length, 14, 4);
      await _0x1c2b6d.load(_0x4a24df);
      _0x1c2b6d.exif = _0x2f6b01;
      await _0x1c2b6d.save(_0x386b4b);
      _0x298223(fs.readFileSync(_0x386b4b));
    } catch (_0x1cb56d) {
      _0x4eca83(_0x1cb56d);
    } finally {
      for (const _0x58e3fd of [_0x4a24df, _0x386b4b]) {
        try {
          fs.unlinkSync(_0x58e3fd);
        } catch {}
      }
    }
  });
}
module.exports = {
  MAX_SECONDS: MAX_SECONDS,
  downloadMedia: downloadMedia,
  ttsBuffer: ttsBuffer,
  toOpus: toOpus,
  stickerFromBuffer: stickerFromBuffer,
  addStickerExif: addStickerExif
};