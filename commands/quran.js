const axios = require("axios");
module.exports = async _0x2ebce1 => {
  const {
    reply: _0x4c05cb,
    sock: _0x3baf43,
    jid: _0x404cb3,
    msg: _0x3b4582,
    args: _0x2ed944,
    prefix: _0x530a5c,
    command: _0x42b3c9
  } = _0x2ebce1;
  const _0x3d70d4 = _0x2ed944[0];
  if (!_0x3d70d4) {
    return _0x4c05cb("╭───────────────━⊷\n┃ 🕋 *DIFASI QURAN*\n╰───────────────━⊷\n" + ("*Usage:* `" + _0x530a5c + _0x42b3c9 + " <surah_number/name>`\n") + ("*Example:* `" + _0x530a5c + _0x42b3c9 + " 1` or `" + _0x530a5c + _0x42b3c9 + " Al-Fatiha`\n") + "╰───────────────━⊷");
  }
  await _0x4c05cb("🕋 *Searching for Surah...*");
  try {
    const _0x2bc143 = await axios.get("https://quran-endpoint.vercel.app/quran");
    const _0x444139 = _0x2bc143.data.data.find(_0x4c7365 => _0x4c7365.number === Number(_0x3d70d4) || _0x4c7365.asma.en.short.toLowerCase() === _0x3d70d4.toLowerCase());
    if (!_0x444139) {
      throw new Error("Surah not found.");
    }
    const _0xc3c191 = await axios.get("https://quran-endpoint.vercel.app/quran/" + _0x444139.number);
    const _0x46d009 = _0xc3c191.data.data;
    const _0x4d9498 = "╭───────────────━⊷\n┃ 🕋 *QURAN: THE HOLY BOOK*\n╰───────────────━⊷\n" + ("┃ 📖 *Surah " + _0x46d009.number + ":* " + _0x46d009.asma.ar.long + "\n") + ("┃ 🌐 *English:* " + _0x46d009.asma.en.long + "\n") + ("┃ 📑 *Verses:* " + _0x46d009.ayahCount + "\n") + ("┃ 🌍 *Type:* " + _0x46d009.type.en + "\n") + "╰───────────────━⊷\n┃\n┃ 📝 *Tafsir (Summary):*\n" + ("┃ _" + _0x46d009.tafsir.id.substring(0, 500) + "..._\n") + "┃\n╰───────────────━⊷\n> _DIFASI BOT Spiritual Core_";
    await _0x4c05cb(_0x4d9498);
    if (_0x46d009.recitation.full) {
      await _0x3baf43.sendMessage(_0x404cb3, {
        audio: {
          url: _0x46d009.recitation.full
        },
        mimetype: "audio/mp4",
        ptt: true
      }, {
        quoted: _0x3b4582
      });
    }
  } catch (_0x44301b) {
    console.error("Quran command error:", _0x44301b);
    await _0x4c05cb("❌ *Error:* " + _0x44301b.message);
  }
};