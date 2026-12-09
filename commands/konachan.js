const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x3adfb1 => {
  const {
    reply: _0x319282,
    sock: _0x1a5273,
    jid: _0x34c19d,
    msg: _0x39ff5c
  } = _0x3adfb1;
  const _0x77f8b2 = "https://api.princetechn.com/api/anime/konachan?apikey=prince";
  const _0x56b02d = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x56b02d)) {
    fs.mkdirSync(_0x56b02d, {
      recursive: true
    });
  }
  await _0x319282("⏳ *Fetching Konachan content...*");
  try {
    const _0x253763 = await axios.get(_0x77f8b2, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x5c5b84 = _0x253763.data?.result;
    if (!_0x5c5b84) {
      throw new Error("API returned an empty result.");
    }
    const _0x1e711f = await axios.get(_0x5c5b84, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x1f2ea7 = Buffer.from(_0x1e711f.data);
    const _0x49ac91 = "konachan_" + Date.now() + ".jpg";
    const _0xadbfa2 = path.join(_0x56b02d, _0x49ac91);
    fs.writeFileSync(_0xadbfa2, _0x1f2ea7);
    await _0x1a5273.sendMessage(_0x34c19d, {
      image: fs.readFileSync(_0xadbfa2),
      caption: "✨ *Konachan Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x39ff5c
    });
    if (fs.existsSync(_0xadbfa2)) {
      fs.unlinkSync(_0xadbfa2);
    }
  } catch (_0x15d914) {
    console.error("Konachan command error:", _0x15d914);
    if (_0x15d914.code === "ECONNABORTED") {
      return _0x319282("❌ Connection timed out. Try again.");
    }
    await _0x319282("❌ *Failed to fetch art:* " + _0x15d914.message);
  }
};