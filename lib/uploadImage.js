const fetch = require("node-fetch");
const FormData = require("form-data");
const FileType = require("file-type");
const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
function getTmpDir() {
  const _0x3c6457 = get().baseDir || path.join(__dirname, "..");
  const _0x347dd8 = path.join(_0x3c6457, "tmp");
  if (!fs.existsSync(_0x347dd8)) {
    fs.mkdirSync(_0x347dd8, {
      recursive: true
    });
  }
  return _0x347dd8;
}
async function uploadImage(_0x19c9ab) {
  try {
    const _0x4109db = getTmpDir();
    const _0x4018b3 = await FileType.fromBuffer(_0x19c9ab);
    const {
      ext: _0x36d297,
      mime: _0x2ba627
    } = _0x4018b3 || {
      ext: "png",
      mime: "image/png"
    };
    const _0x1f3987 = path.join(_0x4109db, "temp_" + Date.now() + "." + _0x36d297);
    fs.writeFileSync(_0x1f3987, _0x19c9ab);
    const _0x112039 = new FormData();
    _0x112039.append("files[]", fs.createReadStream(_0x1f3987));
    const _0x3d9918 = await fetch("https://qu.ax/upload.php", {
      method: "POST",
      body: _0x112039,
      headers: _0x112039.getHeaders()
    });
    fs.unlinkSync(_0x1f3987);
    const _0x54e31e = await _0x3d9918.json();
    if (_0x54e31e && _0x54e31e.success) {
      return _0x54e31e.files[0].url;
    } else {
      const _0x11da63 = new FormData();
      _0x11da63.append("file", _0x19c9ab, {
        filename: "upload." + _0x36d297,
        contentType: _0x2ba627
      });
      const _0x4de1a1 = await fetch("https://telegra.ph/upload", {
        method: "POST",
        body: _0x11da63
      });
      const _0x36a89c = await _0x4de1a1.json();
      if (_0x36a89c[0]?.src) {
        return "https://telegra.ph" + _0x36a89c[0].src;
      }
      throw new Error("Failed to upload image to both services");
    }
  } catch (_0x3f70f6) {
    console.error("Upload error:", _0x3f70f6);
    throw _0x3f70f6;
  }
}
module.exports = {
  uploadImage: uploadImage
};