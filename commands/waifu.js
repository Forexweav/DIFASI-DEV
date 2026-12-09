const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x31d067 => {
  const {
    reply: _0x5aa367,
    sock: _0x4e4e71,
    jid: _0x181c91,
    msg: _0x1605a8
  } = _0x31d067;
  const _0x5940ea = "https://api.princetechn.com/api/anime/waifu?apikey=prince";
  const _0x551ca2 = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x551ca2)) {
    fs.mkdirSync(_0x551ca2, {
      recursive: true
    });
  }
  await _0x5aa367("⏳ *Fetching waifu content...*");
  try {
    const _0x5ad0e3 = await axios.get(_0x5940ea, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x21d867 = _0x5ad0e3.data?.result;
    if (!_0x21d867) {
      throw new Error("API returned an empty result.");
    }
    const _0x574dbb = await axios.get(_0x21d867, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x2d0ccd = Buffer.from(_0x574dbb.data);
    const _0x3de594 = "konachan_" + Date.now() + ".jpg";
    const _0x176ef0 = path.join(_0x551ca2, _0x3de594);
    fs.writeFileSync(_0x176ef0, _0x2d0ccd);
    await _0x4e4e71.sendMessage(_0x181c91, {
      image: fs.readFileSync(_0x176ef0),
      caption: "✨ *waifu Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x1605a8
    });
    if (fs.existsSync(_0x176ef0)) {
      fs.unlinkSync(_0x176ef0);
    }
  } catch (_0xafe29a) {
    console.error("waifu command error:", _0xafe29a);
    if (_0xafe29a.code === "ECONNABORTED") {
      return _0x5aa367("❌ Connection timed out. Try again.");
    }
    await _0x5aa367("❌ *Failed to fetch art:* " + _0xafe29a.message);
  }
};