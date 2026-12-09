const fs = require("fs");
const {
  tmpdir
} = require("os");
const crypto = require("crypto");
const ff = require("fluent-ffmpeg");
const webp = require("node-webpmux");
const path = require("path");
ff.setFfmpegPath("/usr/bin/ffmpeg");
ff.setFfprobePath("/usr/bin/ffprobe");
async function imageToWebp(_0xd7fa5b) {
  const _0x488c13 = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  const _0x4df36e = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".jpg");
  fs.writeFileSync(_0x4df36e, _0xd7fa5b);
  await new Promise((_0x28543c, _0x40975d) => {
    ff(_0x4df36e).on("error", _0x40975d).on("end", () => _0x28543c(true)).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(512,iw)':min(512,ih):force_original_aspect_ratio=decrease,fps=15,pad=512:512:-1:-1:color=white@0.0,split[a][b];[a]palettegen=reserve_transparent=on:transparency_color=ffffff[p];[b][p]paletteuse"]).toFormat("webp").save(_0x488c13);
  });
  const _0x59d2d2 = fs.readFileSync(_0x488c13);
  fs.unlinkSync(_0x488c13);
  fs.unlinkSync(_0x4df36e);
  return _0x59d2d2;
}
async function videoToWebp(_0x5d6728) {
  const _0x36ec23 = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  const _0xb73dc1 = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".mp4");
  fs.writeFileSync(_0xb73dc1, _0x5d6728);
  await new Promise((_0x3c8683, _0x2e46e8) => {
    ff(_0xb73dc1).on("error", _0x2e46e8).on("end", () => _0x3c8683(true)).addOutputOptions(["-vcodec", "libwebp", "-vf", "scale='min(512,iw)':min(512,ih):force_original_aspect_ratio=decrease,fps=15,pad=512:512:-1:-1:color=white@0.0,split[a][b];[a]palettegen=reserve_transparent=on:transparency_color=ffffff[p];[b][p]paletteuse", "-loop", "0", "-ss", "00:00:00", "-t", "00:00:08", "-preset", "default", "-an", "-vsync", "0"]).toFormat("webp").save(_0x36ec23);
  });
  const _0xb603a6 = fs.readFileSync(_0x36ec23);
  fs.unlinkSync(_0x36ec23);
  fs.unlinkSync(_0xb73dc1);
  return _0xb603a6;
}
async function writeExif(_0x1befdf, _0x2282d8, _0x499044) {
  let _0x10deab = _0x2282d8 ? await videoToWebp(_0x1befdf) : await imageToWebp(_0x1befdf);
  const _0x3b9bfa = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  const _0x5a8056 = path.join(tmpdir(), crypto.randomBytes(6).readUIntLE(0, 6).toString(36) + ".webp");
  fs.writeFileSync(_0x3b9bfa, _0x10deab);
  if (_0x499044.packname || _0x499044.author) {
    const _0x27fafd = new webp.Image();
    const _0x3ed112 = {
      "sticker-pack-id": "VANGUARD-MD-" + crypto.randomBytes(4).toString("hex"),
      "sticker-pack-name": _0x499044.packname || "DIFASI BOT",
      "sticker-pack-publisher": _0x499044.author || "DIFASI",
      emojis: _0x499044.categories ? _0x499044.categories : ["🤖", "🗿"]
    };
    const _0xa2314c = Buffer.from([73, 73, 42, 0, 8, 0, 0, 0, 1, 0, 65, 87, 7, 0, 0, 0, 0, 0, 22, 0, 0, 0]);
    const _0x1c2b9c = Buffer.from(JSON.stringify(_0x3ed112), "utf-8");
    const _0x20e432 = Buffer.concat([_0xa2314c, _0x1c2b9c]);
    _0x20e432.writeUIntLE(_0x1c2b9c.length, 14, 4);
    await _0x27fafd.load(_0x3b9bfa);
    fs.unlinkSync(_0x3b9bfa);
    _0x27fafd.exif = _0x20e432;
    await _0x27fafd.save(_0x5a8056);
    const _0xa475e5 = fs.readFileSync(_0x5a8056);
    fs.unlinkSync(_0x5a8056);
    return _0xa475e5;
  }
  return _0x10deab;
}
module.exports = {
  writeExif: writeExif
};