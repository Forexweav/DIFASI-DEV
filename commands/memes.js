const axios = require("axios");
const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
const REPO_OWNER = "ojoco";
const REPO_NAME = "memes";
const MEMES_FOLDER = "memes";
function getBaseDir() {
  const _0x4d4fae = get();
  return _0x4d4fae.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x4ec465 => {
  const {
    reply: _0x50139a,
    sock: _0x164199,
    msg: _0x3ab9fd
  } = _0x4ec465;
  await _0x50139a("⏳ Loading memes please wait ..");
  const _0x24de9c = getBaseDir();
  const _0x1933df = path.join(_0x24de9c, "memesdata.json");
  try {
    fs.mkdirSync(_0x24de9c, {
      recursive: true
    });
  } catch (_0x1cca91) {}
  if (!fs.existsSync(_0x1933df)) {
    fs.writeFileSync(_0x1933df, JSON.stringify([]));
  }
  try {
    const _0x4eedf8 = "https://api.github.com/repos/" + REPO_OWNER + "/" + REPO_NAME + "/contents/" + MEMES_FOLDER;
    const {
      data: _0x24315d
    } = await axios.get(_0x4eedf8, {
      timeout: 8000
    });
    const _0x238de5 = _0x24315d.filter(_0x13fea0 => _0x13fea0.type === "file" && /\.(jpg|jpeg|png|gif|webp)$/i.test(_0x13fea0.name));
    if (_0x238de5.length === 0) {
      return _0x50139a("❌ No memes found.");
    }
    let _0x2c640f = [];
    try {
      _0x2c640f = JSON.parse(fs.readFileSync(_0x1933df, "utf8"));
    } catch (_0x623e85) {}
    let _0x2d5baa = _0x238de5.filter(_0x3549d3 => !_0x2c640f.includes(_0x3549d3.name));
    if (_0x2d5baa.length < 10) {
      _0x2c640f = [];
      _0x2d5baa = _0x238de5;
    }
    const _0x766620 = [];
    const _0x29b3aa = [..._0x2d5baa].sort(() => 0.5 - Math.random());
    for (let _0x29bd3d = 0; _0x29bd3d < 10 && _0x29bd3d < _0x29b3aa.length; _0x29bd3d++) {
      _0x766620.push(_0x29b3aa[_0x29bd3d]);
    }
    for (const _0x4d6b00 of _0x766620) {
      const _0x205ab2 = "https://raw.githubusercontent.com/" + REPO_OWNER + "/" + REPO_NAME + "/main/" + MEMES_FOLDER + "/" + _0x4d6b00.name;
      await _0x164199.sendMessage(_0x3ab9fd.key.remoteJid, {
        image: {
          url: _0x205ab2
        }
      });
    }
    const _0xc93d65 = _0x766620.map(_0x44441d => _0x44441d.name);
    _0x2c640f = [...new Set([..._0x2c640f, ..._0xc93d65])];
    fs.writeFileSync(_0x1933df, JSON.stringify(_0x2c640f, null, 2));
    await _0x50139a("Memes Delivered Successfully ✅");
  } catch (_0x26f4c1) {
    console.error("Memes error:", _0x26f4c1);
    await _0x50139a("❌ Failed to load memes. Please try again later.");
  }
};