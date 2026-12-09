const axios = require("axios");
module.exports = async _0x423e5d => {
  const {
    reply: _0x34e11d,
    args: _0x12a09e,
    quoted: _0x371c5e,
    prefix: _0x2df067,
    command: _0x418b02
  } = _0x423e5d;
  let _0x4d0bc8 = "";
  let _0x388350 = "";
  if (_0x371c5e) {
    _0x4d0bc8 = _0x371c5e.message?.conversation || _0x371c5e.message?.extendedTextMessage?.text || _0x371c5e.message?.imageMessage?.caption || "";
    _0x388350 = _0x12a09e[0]?.toLowerCase();
  } else {
    if (_0x12a09e.length < 2) {
      return _0x34e11d("╭───────────────━⊷\n┃ 🌐 *DIFASI TRANSLATOR*\n╰───────────────━⊷\n*Usage:*\n" + ("1. Reply to text: `" + _0x2df067 + _0x418b02 + " <lang>`\n") + ("2. Direct text: `" + _0x2df067 + _0x418b02 + " <text> <lang>`\n\n") + ("*Example:* `" + _0x2df067 + _0x418b02 + " hello es`\n") + "╰───────────────━⊷");
    }
    _0x388350 = _0x12a09e.pop().toLowerCase();
    _0x4d0bc8 = _0x12a09e.join(" ");
  }
  if (!_0x4d0bc8 || !_0x388350) {
    return _0x34e11d("❌ *Error:* Provide text and a valid language code (e.g., en, fr, es).");
  }
  await _0x34e11d("⏳ *Translating...*");
  let _0x10c37e = null;
  try {
    const _0x18e45b = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + _0x388350 + "&dt=t&q=" + encodeURIComponent(_0x4d0bc8);
    const _0x2e70d8 = await axios.get(_0x18e45b);
    if (_0x2e70d8.data?.[0]?.[0]?.[0]) {
      _0x10c37e = _0x2e70d8.data[0][0][0];
    }
    if (!_0x10c37e) {
      const _0x4d8681 = "https://api.mymemory.translated.net/get?q=" + encodeURIComponent(_0x4d0bc8) + "&langpair=auto|" + _0x388350;
      const _0x1e958c = await axios.get(_0x4d8681);
      if (_0x1e958c.data?.responseData?.translatedText) {
        _0x10c37e = _0x1e958c.data.responseData.translatedText;
      }
    }
    if (!_0x10c37e) {
      const _0x51027c = "https://api.dreaded.site/api/translate?text=" + encodeURIComponent(_0x4d0bc8) + "&lang=" + _0x388350;
      const _0x18712a = await axios.get(_0x51027c);
      if (_0x18712a.data?.translated) {
        _0x10c37e = _0x18712a.data.translated;
      }
    }
    if (!_0x10c37e) {
      throw new Error("All translation engines failed.");
    }
    const _0x3ef524 = "╭───────────────━⊷\n┃ 🌐 *DIFASI TRANSLATION*\n╰───────────────━⊷\n" + ("┃ 🎯 *To:* " + _0x388350.toUpperCase() + "\n") + "┃\n┃ 📝 *Result:*\n" + ("┃ " + _0x10c37e + "\n") + "╰───────────────━⊷\n> _Powered by DIFASI Multi-Engine_";
    await _0x34e11d(_0x3ef524);
  } catch (_0x5b59a7) {
    console.error("Translation error:", _0x5b59a7);
    await _0x34e11d("❌ *Translation Failed:* " + _0x5b59a7.message);
  }
};