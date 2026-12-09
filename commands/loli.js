const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x52e6ae => {
  const {
    reply: _0x4f8a29,
    sock: _0x470d83,
    jid: _0x2c8ec8,
    msg: _0x35ef6d
  } = _0x52e6ae;
  const _0x3bb4e9 = "https://api.princetechn.com/api/anime/loli?apikey=prince";
  const _0x2c1a84 = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x2c1a84)) {
    fs.mkdirSync(_0x2c1a84, {
      recursive: true
    });
  }
  await _0x4f8a29("⏳ *Fetching loli content...*");
  try {
    const _0x2749e5 = await axios.get(_0x3bb4e9, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x5db852 = _0x2749e5.data?.result;
    if (!_0x5db852) {
      throw new Error("API returned an empty result.");
    }
    const _0x8745a1 = await axios.get(_0x5db852, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x4ef699 = Buffer.from(_0x8745a1.data);
    const _0x118d1d = "konachan_" + Date.now() + ".jpg";
    const _0x499a66 = path.join(_0x2c1a84, _0x118d1d);
    fs.writeFileSync(_0x499a66, _0x4ef699);
    await _0x470d83.sendMessage(_0x2c8ec8, {
      image: fs.readFileSync(_0x499a66),
      caption: "✨ *Loli Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x35ef6d
    });
    if (fs.existsSync(_0x499a66)) {
      fs.unlinkSync(_0x499a66);
    }
  } catch (_0x588a14) {
    console.error("Loli command error:", _0x588a14);
    if (_0x588a14.code === "ECONNABORTED") {
      return _0x4f8a29("❌ Connection timed out. Try again.");
    }
    await _0x4f8a29("❌ *Failed to fetch art:* " + _0x588a14.message);
  }
};