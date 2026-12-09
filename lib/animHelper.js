const axios = require("axios");
module.exports = async (_0x26b122, _0x5f31be) => {
  const {
    sock: _0x3fce62,
    jid: _0x395932,
    msg: _0x560186,
    reply: _0x161931
  } = _0x26b122;
  const _0x421e63 = _0x5f31be.toLowerCase();
  await _0x161931("📡 *fetching images of *" + _0x421e63.toUpperCase() + "*...");
  try {
    const _0x40f52c = "https://raw.githubusercontent.com/Guru322/api/Guru/BOT-JSON/anime-" + _0x421e63 + ".json";
    const _0x963026 = await axios.get(_0x40f52c, {
      timeout: 15000
    });
    const _0x5b87d4 = _0x963026.data;
    if (!Array.isArray(_0x5b87d4) || _0x5b87d4.length === 0) {
      return _0x161931("❌ No images found for " + _0x421e63 + " in the database.");
    }
    const _0x1c8ab0 = _0x5b87d4.sort(() => 0.5 - Math.random()).slice(0, 3);
    for (const _0x1fe2f0 of _0x1c8ab0) {
      try {
        const _0x3333c8 = await axios.get(_0x1fe2f0, {
          responseType: "arraybuffer",
          timeout: 10000
        });
        await _0x3fce62.sendMessage(_0x395932, {
          image: Buffer.from(_0x3333c8.data),
          caption: "✨ *Character:* " + _0x421e63.toUpperCase() + "\n> _DIFASI BOT_"
        }, {
          quoted: _0x560186
        });
      } catch (_0x58f879) {
        continue;
      }
    }
  } catch (_0x263875) {
    _0x161931("❌ *Database Error:* Could not connect to the anime vault.");
  }
};