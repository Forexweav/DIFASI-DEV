const axios = require("axios");
module.exports = async _0x2d502e => {
  const {
    reply: _0x5ca9f,
    sock: _0x46c516,
    jid: _0x5d6294,
    msg: _0x468b7d
  } = _0x2d502e;
  const _0x4567b1 = "https://api.princetechn.com/api/anime/hneko?apikey=prince";
  await _0x5ca9f("⏳ *Fetching hneko content...*");
  try {
    const _0x11367c = await axios.get(_0x4567b1, {
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    const _0x53cc93 = _0x11367c.data?.result;
    if (!_0x53cc93) {
      throw new Error("API returned an empty result.");
    }
    const _0x1e60da = await axios.get(_0x53cc93, {
      responseType: "arraybuffer",
      timeout: 20000,
      headers: {
        Accept: "image/*"
      }
    });
    const _0x17a841 = Buffer.from(_0x1e60da.data);
    await _0x46c516.sendMessage(_0x5d6294, {
      image: _0x17a841,
      caption: "🔥 *Hneko Content Generated*\n> _DIFASI BOT Reality_"
    }, {
      quoted: _0x468b7d
    });
  } catch (_0x30ecab) {
    console.error("Hneko command error:", _0x30ecab);
    if (_0x30ecab.response?.status === 404) {
      return _0x5ca9f("❌ Content not found at the source.");
    }
    if (_0x30ecab.code === "ECONNABORTED") {
      return _0x5ca9f("❌ Connection timed out. Try again.");
    }
    await _0x5ca9f("❌ *Failed to fetch:* " + _0x30ecab.message);
  }
};