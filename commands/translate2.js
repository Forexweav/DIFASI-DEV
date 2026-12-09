'use strict';

const translate = require("@vitalets/google-translate-api");
module.exports = async _0x4b8a94 => {
  const {
    args: _0x4759cb,
    reply: _0x11f34a,
    react: _0x3fe9b9,
    quoted: _0x38d8bc,
    prefix: _0x46bf26,
    command: _0x24973d
  } = _0x4b8a94;
  const _0x33f43c = _0x46bf26 === "none" || _0x46bf26 === "" || _0x46bf26 == null ? "" : _0x46bf26;
  const _0x30c159 = "" + _0x33f43c + _0x24973d;
  let _0xc141ed = _0x4759cb.slice(1).join(" ");
  if (_0x38d8bc?.message?.conversation) {
    _0xc141ed = _0x38d8bc.message.conversation;
  } else if (_0x38d8bc?.message?.extendedTextMessage?.text) {
    _0xc141ed = _0x38d8bc.message.extendedTextMessage.text;
  } else if (!_0xc141ed && _0x4759cb.length === 1 && _0x38d8bc) {
    _0xc141ed = _0x38d8bc.text;
  }
  const _0x1fd57a = _0x4759cb[0] || "en";
  if (!_0xc141ed) {
    return _0x11f34a("🌍 *Translator*\n\nUsage:\n`" + _0x30c159 + " <lang> <text>`\n`" + _0x30c159 + " <lang>` (Reply to a message)\n\nExample: `" + _0x30c159 + " es Hello world`");
  }
  await _0x3fe9b9("🌍");
  try {
    const _0x45272f = await translate(_0xc141ed, {
      to: _0x1fd57a
    });
    await _0x3fe9b9("✅");
    return _0x11f34a("🌍 *Translation (" + _0x45272f.from.language.iso + " ➔ " + _0x1fd57a + ")*\n\n" + ("📝 *Original:*\n" + _0xc141ed + "\n\n") + ("✨ *Translated:*\n" + _0x45272f.text));
  } catch (_0x3af18f) {
    console.error("[TRANSLATE]", _0x3af18f.message);
    await _0x3fe9b9("❌");
    return _0x11f34a("❌ Translation failed. Make sure the language code is valid (e.g., en, es, fr).");
  }
};