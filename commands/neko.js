const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x1108bb => {
  const {
    reply: _0x4a3f16,
    sock: _0x3d5cad,
    jid: _0x585f48,
    msg: _0x15f371
  } = _0x1108bb;
  const _0x58c594 = "https://api.princetechn.com/api/anime/neko?apikey=prince";
  const _0x5452a2 = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x5452a2)) {
    fs.mkdirSync(_0x5452a2, {
      recursive: true
    });
  }
  await _0x4a3f16("⏳ *Fetching neko content...*");
  try {
    const _0x4c7246 = await axios.get(_0x58c594, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x3ed6f4 = _0x4c7246.data?.result;
    if (!_0x3ed6f4) {
      throw new Error("API returned an empty result.");
    }
    const _0x31c147 = await axios.get(_0x3ed6f4, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x3d451a = Buffer.from(_0x31c147.data);
    const _0x2cc111 = "konachan_" + Date.now() + ".jpg";
    const _0x585bce = path.join(_0x5452a2, _0x2cc111);
    fs.writeFileSync(_0x585bce, _0x3d451a);
    await _0x3d5cad.sendMessage(_0x585f48, {
      image: fs.readFileSync(_0x585bce),
      caption: "✨ *Neko Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x15f371
    });
    if (fs.existsSync(_0x585bce)) {
      fs.unlinkSync(_0x585bce);
    }
  } catch (_0x5aa025) {
    console.error("neko command error:", _0x5aa025);
    if (_0x5aa025.code === "ECONNABORTED") {
      return _0x4a3f16("❌ Connection timed out. Try again.");
    }
    await _0x4a3f16("❌ *Failed to fetch art:* " + _0x5aa025.message);
  }
};