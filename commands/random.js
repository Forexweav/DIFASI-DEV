const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x1717ac => {
  const {
    reply: _0x1dc6f2,
    sock: _0x5354e,
    jid: _0x6013fe,
    msg: _0x2183eb
  } = _0x1717ac;
  const _0x1fbff4 = "https://api.princetechn.com/api/anime/random?apikey=prince";
  const _0x2c282e = path.join(__dirname, "..", "temp");
  if (!fs.existsSync(_0x2c282e)) {
    fs.mkdirSync(_0x2c282e, {
      recursive: true
    });
  }
  await _0x1dc6f2("🔍 *Scanning database for random anime...*");
  try {
    const _0x49f99a = await axios.get(_0x1fbff4, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x3d97f6 = _0x49f99a.data?.result;
    if (!_0x3d97f6) {
      throw new Error("Could not find any anime data.");
    }
    let _0x73dff3 = "╭───────────────━⊷\n";
    _0x73dff3 += "┃ 📺 *" + (_0x3d97f6.title || "Unknown Anime") + "*\n";
    _0x73dff3 += "╰───────────────━⊷\n";
    if (_0x3d97f6.episodes) {
      _0x73dff3 += "┃ 🎞️ *Episodes:* " + _0x3d97f6.episodes + "\n";
    }
    if (_0x3d97f6.status) {
      _0x73dff3 += "┃ 📊 *Status:* " + _0x3d97f6.status + "\n";
    }
    if (_0x3d97f6.link) {
      _0x73dff3 += "┃ 🔗 *Link:* " + _0x3d97f6.link + "\n";
    }
    _0x73dff3 += "╰───────────────━⊷\n";
    if (_0x3d97f6.synopsis) {
      const _0x502c27 = _0x3d97f6.synopsis.length > 400 ? _0x3d97f6.synopsis.substring(0, 397) + "..." : _0x3d97f6.synopsis;
      _0x73dff3 += "📝 *Synopsis:*\n_" + _0x502c27 + "_\n";
      _0x73dff3 += "╰───────────────━⊷\n";
    }
    _0x73dff3 += "> _DIFASI BOT Discovery_";
    if (_0x3d97f6.thumbnail) {
      try {
        const _0xa65c2b = await axios.get(_0x3d97f6.thumbnail, {
          responseType: "arraybuffer",
          timeout: 15000
        });
        const _0x4170a8 = Buffer.from(_0xa65c2b.data);
        const _0xd83baa = path.join(_0x2c282e, "random_" + Date.now() + ".jpg");
        fs.writeFileSync(_0xd83baa, _0x4170a8);
        await _0x5354e.sendMessage(_0x6013fe, {
          image: fs.readFileSync(_0xd83baa),
          caption: _0x73dff3
        }, {
          quoted: _0x2183eb
        });
        if (fs.existsSync(_0xd83baa)) {
          fs.unlinkSync(_0xd83baa);
        }
        return;
      } catch (_0x32ce36) {
        console.error("Thumbnail download failed:", _0x32ce36.message);
      }
    }
    await _0x1dc6f2(_0x73dff3);
  } catch (_0x2c85f0) {
    console.error("Random anime command error:", _0x2c85f0);
    await _0x1dc6f2("❌ *Database Error:* " + _0x2c85f0.message);
  }
};