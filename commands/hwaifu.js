const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x423d65 => {
  const {
    reply: _0x138e7d,
    sock: _0x2c8ec5,
    jid: _0x20c4f7,
    msg: _0x5d2c1f
  } = _0x423d65;
  const _0x4295d8 = "https://api.princetechn.com/api/anime/hwaifu?apikey=prince";
  const _0x5a439c = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x5a439c)) {
    fs.mkdirSync(_0x5a439c, {
      recursive: true
    });
  }
  await _0x138e7d("⏳ *Fetching hwaifu content...*");
  try {
    const _0x4afcfd = await axios.get(_0x4295d8, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x3bb389 = _0x4afcfd.data?.result;
    if (!_0x3bb389 || typeof _0x3bb389 !== "string") {
      throw new Error("API returned an invalid image URL.");
    }
    const _0x5142fd = await axios.get(_0x3bb389, {
      responseType: "arraybuffer",
      timeout: 20000,
      headers: {
        Accept: "image/*"
      }
    });
    const _0x3f403 = Buffer.from(_0x5142fd.data);
    await _0x2c8ec5.sendMessage(_0x20c4f7, {
      image: _0x3f403,
      caption: "🔥 *Hwaifu Content Generated*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x5d2c1f
    });
  } catch (_0x3d854b) {
    console.error("Hwaifu command error:", _0x3d854b);
    if (_0x3d854b.response?.status === 404) {
      return _0x138e7d("❌ Source image not found. The API might be updating.");
    }
    if (_0x3d854b.code === "ECONNABORTED") {
      return _0x138e7d("❌ Connection timed out. The server is taking too long.");
    }
    await _0x138e7d("❌ *Failed to fetch:* " + _0x3d854b.message);
  }
};