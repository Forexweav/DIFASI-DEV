const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x106df1 => {
  const {
    reply: _0x4ade6c,
    sock: _0x135050,
    jid: _0x346cc5,
    msg: _0x461e41
  } = _0x106df1;
  const _0x3451b6 = "https://api.princetechn.com/api/anime/megumin?apikey=prince";
  const _0x576507 = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x576507)) {
    fs.mkdirSync(_0x576507, {
      recursive: true
    });
  }
  await _0x4ade6c("⏳ *Fetching megumin content...*");
  try {
    const _0xd94658 = await axios.get(_0x3451b6, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x18e6ae = _0xd94658.data?.result;
    if (!_0x18e6ae) {
      throw new Error("API returned an empty result.");
    }
    const _0x2491e8 = await axios.get(_0x18e6ae, {
      responseType: "arraybuffer",
      timeout: 20000
    });
    const _0x34d7fc = Buffer.from(_0x2491e8.data);
    const _0x3a08fe = "konachan_" + Date.now() + ".jpg";
    const _0x334d69 = path.join(_0x576507, _0x3a08fe);
    fs.writeFileSync(_0x334d69, _0x34d7fc);
    await _0x135050.sendMessage(_0x346cc5, {
      image: fs.readFileSync(_0x334d69),
      caption: "✨ *Megumin Anime Art*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x461e41
    });
    if (fs.existsSync(_0x334d69)) {
      fs.unlinkSync(_0x334d69);
    }
  } catch (_0x3f8014) {
    console.error("megumin command error:", _0x3f8014);
    if (_0x3f8014.code === "ECONNABORTED") {
      return _0x4ade6c("❌ Connection timed out. Try again.");
    }
    await _0x4ade6c("❌ *Failed to fetch art:* " + _0x3f8014.message);
  }
};