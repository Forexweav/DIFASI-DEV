'use strict';

const axios = require("axios");
const {
  exec
} = require("child_process");
const fs = require("fs");
const path = require("path");
const webp = require("node-webpmux");
const crypto = require("crypto");
const ANIMU_BASE = "https://api.some-random-api.com/animu";
async function convertMediaToSticker(_0x614f13, _0x4b8650) {
  const _0x564524 = path.join(process.cwd(), "tmp");
  if (!fs.existsSync(_0x564524)) {
    fs.mkdirSync(_0x564524, {
      recursive: true
    });
  }
  const _0x1b6f35 = _0x4b8650 ? "gif" : "jpg";
  const _0x5abef8 = path.join(_0x564524, "animu_" + Date.now() + "." + _0x1b6f35);
  const _0x4c8663 = path.join(_0x564524, "animu_" + Date.now() + ".webp");
  const _0x484325 = path.join(_0x564524, "animu_final_" + Date.now() + ".webp");
  fs.writeFileSync(_0x5abef8, _0x614f13);
  const _0x38670e = process.env.FFMPEG_PATH || "ffmpeg";
  const _0x1892db = _0x4b8650 ? "\"" + _0x38670e + "\" -y -i \"" + _0x5abef8 + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000,fps=15\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 60 -compression_level 6 \"" + _0x4c8663 + "\"" : "\"" + _0x38670e + "\" -y -i \"" + _0x5abef8 + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000\" -c:v libwebp -preset default -loop 0 -vsync 0 -pix_fmt yuva420p -quality 75 -compression_level 6 \"" + _0x4c8663 + "\"";
  await new Promise((_0x5bc0bf, _0x366a84) => {
    exec(_0x1892db, _0x3c437f => _0x3c437f ? _0x366a84(_0x3c437f) : _0x5bc0bf());
  });
  let _0x194c4e = fs.readFileSync(_0x4c8663);
  const _0x16bdb2 = new webp.Image();
  await _0x16bdb2.load(_0x194c4e);
  const _0x35f073 = {
    "sticker-pack-id": crypto.randomBytes(32).toString("hex"),
    "sticker-pack-name": "DIFASI Anime",
    emojis: ["🎌"]
  };
  const _0x392265 = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
  const _0x3a428b = Buffer.from(JSON.stringify(_0x35f073), "utf8");
  const _0x5767a3 = Buffer.concat([_0x392265, _0x3a428b]);
  _0x5767a3.writeUIntLE(_0x3a428b.length, 14, 4);
  _0x16bdb2.exif = _0x5767a3;
  await _0x16bdb2.save(_0x484325);
  const _0x58110f = fs.readFileSync(_0x484325);
  try {
    fs.unlinkSync(_0x5abef8);
  } catch {}
  try {
    fs.unlinkSync(_0x4c8663);
  } catch {}
  try {
    fs.unlinkSync(_0x484325);
  } catch {}
  return _0x58110f;
}
async function fetchAnimu(_0x38b5f9) {
  const _0x27794a = await axios.get(ANIMU_BASE + "/" + _0x38b5f9);
  const _0xf26226 = _0x27794a.data || {};
  if (_0xf26226.link) {
    const _0x8876c0 = _0xf26226.link;
    const _0x1110de = _0x8876c0.toLowerCase().endsWith(".gif");
    const _0x1c68ba = await axios.get(_0x8876c0, {
      responseType: "arraybuffer",
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x1e0745 = Buffer.from(_0x1c68ba.data);
    const _0x4d8dd8 = await convertMediaToSticker(_0x1e0745, _0x1110de);
    return {
      type: "sticker",
      buffer: _0x4d8dd8
    };
  }
  if (_0xf26226.quote) {
    return {
      type: "text",
      text: _0xf26226.quote
    };
  }
  throw new Error("No media or quote returned");
}
module.exports = {
  fetchAnimu: fetchAnimu
};