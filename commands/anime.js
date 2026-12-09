const axios = require("axios");
const supportedAnimes = ["akira", "akiyama", "anna", "asuna", "ayuzawa", "boruto", "chiho", "chitoge", "deidara", "erza", "elaina", "eba", "emilia", "hestia", "hinata", "inori", "isuzu", "itachi", "itori", "kaga", "kagura", "kaori", "keneki", "kotori", "kurumi", "madara", "mikasa", "miku", "minato", "naruto", "nezuko", "sagiri", "sasuke", "sakura"];
module.exports = async _0x3f555e => {
  const {
    reply: _0x3aad40,
    sock: _0x4a0a14,
    jid: _0x22a8e2,
    msg: _0x88003b,
    args: _0x4b64c9,
    prefix: _0x32ef1a,
    command: _0x245466
  } = _0x3f555e;
  const _0x4580e3 = _0x4b64c9[0]?.toLowerCase();
  if (!_0x4580e3 || !supportedAnimes.includes(_0x4580e3)) {
    let _0x17686f = "\n";
    _0x17686f += "🎀 *DIFASI ANIME WALLS*\n";
    _0x17686f += "\n";
    _0x17686f += "*Available Characters:*\n";
    const _0x1efc16 = [];
    for (let _0x295920 = 0; _0x295920 < supportedAnimes.length; _0x295920 += 3) {
      _0x1efc16.push(supportedAnimes.slice(_0x295920, _0x295920 + 3).join(" | "));
    }
    _0x17686f += _0x1efc16.join("\n") + "\n";
    _0x17686f += "\n";
    _0x17686f += "📌 *Usage:* `" + _0x32ef1a + _0x245466 + " <name>`\n";
    _0x17686f += "💡 *Example:* `" + _0x32ef1a + _0x245466 + " hinata`\n";
    _0x17686f += "\n";
    _0x17686f += "> _DIFASI BOT Reality_";
    return _0x3aad40(_0x17686f);
  }
  await _0x3aad40("📡 *Fetching random " + _0x4580e3 + " images...*");
  try {
    const _0x433cad = "https://raw.githubusercontent.com/Guru322/api/Guru/BOT-JSON/anime-" + _0x4580e3 + ".json";
    const _0x566801 = await axios.get(_0x433cad, {
      timeout: 15000
    });
    const _0x502daf = _0x566801.data;
    if (!Array.isArray(_0x502daf) || _0x502daf.length === 0) {
      throw new Error("Database is empty for this character.");
    }
    const _0x3b6d82 = _0x502daf.sort(() => 0.5 - Math.random());
    const _0x1a0b99 = _0x3b6d82.slice(0, 3);
    for (const _0x4e89e2 of _0x1a0b99) {
      try {
        const _0x2b692b = await axios.get(_0x4e89e2, {
          responseType: "arraybuffer",
          timeout: 10000
        });
        await _0x4a0a14.sendMessage(_0x22a8e2, {
          image: Buffer.from(_0x2b692b.data),
          caption: "✨ *Character:* " + _0x4580e3.toUpperCase() + "\n> _DIFASI BOT_"
        }, {
          quoted: _0x88003b
        });
      } catch (_0x516614) {
        console.error("Failed to load image: " + _0x4e89e2);
      }
    }
  } catch (_0xd35faf) {
    console.error("Anime command error:", _0xd35faf);
    await _0x3aad40("❌ *Database Error:* " + _0xd35faf.message);
  }
};