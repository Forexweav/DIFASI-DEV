const fs = require("fs");
const path = require("path");
const {
  execFile
} = require("child_process");
const {
  get
} = require("./configContext");
function getTmpDir() {
  const _0x33d32d = get().baseDir || path.join(__dirname, "..");
  const _0x34b890 = path.join(_0x33d32d, "tmp");
  if (!fs.existsSync(_0x34b890)) {
    fs.mkdirSync(_0x34b890, {
      recursive: true
    });
  }
  return _0x34b890;
}
const execFileAsync = (_0x4bf4ee, _0x16ec9b) => new Promise((_0x3fe4d1, _0xaf88e3) => {
  execFile(_0x4bf4ee, _0x16ec9b, {
    windowsHide: true
  }, _0x1bf193 => {
    if (_0x1bf193) {
      return _0xaf88e3(_0x1bf193);
    }
    _0x3fe4d1();
  });
});
async function toAudio(_0x13e7cb, _0x19ffab = "m4a") {
  const _0x5f1591 = getTmpDir();
  const _0x1f7549 = Date.now() + "_" + Math.random().toString(16).slice(2);
  const _0x347db8 = path.join(_0x5f1591, _0x1f7549 + "." + _0x19ffab);
  const _0x3cc7ef = path.join(_0x5f1591, _0x1f7549 + ".mp3");
  fs.writeFileSync(_0x347db8, _0x13e7cb);
  try {
    await execFileAsync("ffmpeg", ["-y", "-i", _0x347db8, "-vn", "-acodec", "libmp3lame", "-ab", "192k", _0x3cc7ef]);
    return fs.readFileSync(_0x3cc7ef);
  } finally {
    try {
      fs.unlinkSync(_0x347db8);
    } catch {}
    try {
      fs.unlinkSync(_0x3cc7ef);
    } catch {}
  }
}
module.exports = {
  toAudio: toAudio
};