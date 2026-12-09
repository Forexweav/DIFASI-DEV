const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x35e33b => {
  const {
    args: _0x1c9b6b,
    reply: _0xc7c598,
    react: _0x4a6857,
    prefix: _0x851734
  } = _0x35e33b;
  const _0x34a2a5 = _0x1c9b6b.join(" ").trim();
  if (!_0x34a2a5) {
    return _0xc7c598("❌ Usage: " + _0x851734 + "dictionary <word>\nExample: " + _0x851734 + "dictionary cat");
  }
  const _0x3ac379 = config.botName || defaults.botName || "DIFASI BOT";
  await _0x4a6857("📖");
  try {
    const _0x467a09 = await fetchEduData("/dictionary", _0x34a2a5);
    const _0x5dd435 = _0x467a09.meanings || [];
    let _0x25a40a = "📚 *" + _0x467a09.word + "*\n";
    _0x5dd435.forEach(_0x144a0f => {
      _0x25a40a += "\n*" + _0x144a0f.partOfSpeech + "*";
      _0x144a0f.definitions.slice(0, 3).forEach(_0x5aff05 => {
        _0x25a40a += "\n- " + _0x5aff05.definition;
        if (_0x5aff05.example) {
          _0x25a40a += "\n  Example: " + _0x5aff05.example;
        }
      });
    });
    if (_0x467a09.phonetics?.length) {
      _0x25a40a += "\n🔊 Pronunciation: " + (_0x467a09.phonetics[0].text || "");
    }
    _0x25a40a += "\n> _Powered by " + _0x3ac379 + "_";
    if (_0x25a40a.length > 3500) {
      _0x25a40a = _0x25a40a.substring(0, 3400) + "...";
    }
    await _0xc7c598(_0x25a40a);
    await _0x4a6857("✅");
  } catch (_0x123fcb) {
    await _0x4a6857("❌");
    await _0xc7c598("❌ " + _0x123fcb.message);
  }
};