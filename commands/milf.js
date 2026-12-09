const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x240afe => {
  const {
    reply: _0x2fa6d1,
    sock: _0x47b40c,
    jid: _0x56cc73,
    msg: _0x2ed3c7
  } = _0x240afe;
  const _0x4b7414 = "https://api.princetechn.com/api/anime/milf?apikey=prince";
  const _0x397496 = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x397496)) {
    fs.mkdirSync(_0x397496, {
      recursive: true
    });
  }
  await _0x2fa6d1("⏳ *Fetching milf content...*");
  try {
    const _0x1d7fea = await axios.get(_0x4b7414, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x5c92f6 = _0x1d7fea.data?.result;
    if (!_0x5c92f6) {
      throw new Error("API returned an empty result.");
    }
    const _0xec984 = await axios.get(_0x5c92f6, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x6246db = Buffer.from(_0xec984.data);
    const _0xa407b3 = "konachan_" + Date.now() + ".jpg";
    const _0x1ac382 = path.join(_0x397496, _0xa407b3);
    fs.writeFileSync(_0x1ac382, _0x6246db);
    await _0x47b40c.sendMessage(_0x56cc73, {
      image: fs.readFileSync(_0x1ac382),
      caption: "✨ *Milf Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x2ed3c7
    });
    if (fs.existsSync(_0x1ac382)) {
      fs.unlinkSync(_0x1ac382);
    }
  } catch (_0x350029) {
    console.error("megumin command error:", _0x350029);
    if (_0x350029.code === "ECONNABORTED") {
      return _0x2fa6d1("❌ Connection timed out. Try again.");
    }
    await _0x2fa6d1("❌ *Failed to fetch art:* " + _0x350029.message);
  }
};