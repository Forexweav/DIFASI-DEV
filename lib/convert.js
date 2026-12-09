const fs = require("fs");
const path = require("path");
const {
  spawn
} = require("child_process");
function ffmpeg(_0x17f6bc, _0x3ba3c4 = [], _0x3fe653 = "", _0x5df1d8 = "") {
  return new Promise(async (_0x1b6aca, _0x406c6e) => {
    try {
      const _0x21fd0a = path.join(__dirname, "../temp");
      if (!fs.existsSync(_0x21fd0a)) {
        fs.mkdirSync(_0x21fd0a, {
          recursive: true
        });
      }
      let _0x2f68f9 = path.join(_0x21fd0a, Date.now() + "." + _0x3fe653);
      let _0x1fd97b = _0x2f68f9 + "." + _0x5df1d8;
      await fs.promises.writeFile(_0x2f68f9, _0x17f6bc);
      spawn("ffmpeg", ["-y", "-i", _0x2f68f9, ..._0x3ba3c4, _0x1fd97b]).on("error", _0x406c6e).on("close", async _0x25755a => {
        try {
          await fs.promises.unlink(_0x2f68f9);
          if (_0x25755a !== 0) {
            return _0x406c6e(_0x25755a);
          }
          _0x1b6aca(await fs.promises.readFile(_0x1fd97b));
          await fs.promises.unlink(_0x1fd97b);
        } catch (_0xdd9191) {
          _0x406c6e(_0xdd9191);
        }
      });
    } catch (_0x397c65) {
      _0x406c6e(_0x397c65);
    }
  });
}
function toAudio(_0x539011, _0x3cfe0b) {
  return ffmpeg(_0x539011, ["-vn", "-ac", "2", "-b:a", "128k", "-ar", "44100", "-f", "mp3"], _0x3cfe0b, "mp3");
}
function toPTT(_0x1cb613, _0x542fcf) {
  return ffmpeg(_0x1cb613, ["-vn", "-c:a", "libopus", "-b:a", "128k", "-vbr", "on", "-compression_level", "10"], _0x542fcf, "opus");
}
function toVideo(_0xc31130, _0x208985) {
  return ffmpeg(_0xc31130, ["-c:v", "libx264", "-c:a", "aac", "-ab", "128k", "-ar", "44100", "-crf", "32", "-preset", "slow"], _0x208985, "mp4");
}
module.exports = {
  toAudio: toAudio,
  toPTT: toPTT,
  toVideo: toVideo,
  ffmpeg: ffmpeg
};