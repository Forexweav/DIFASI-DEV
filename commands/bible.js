const axios = require("axios");
module.exports = async _0x3cfa77 => {
  const {
    reply: _0x54497a,
    args: _0xab44fc,
    prefix: _0x592c21,
    command: _0x17bef6
  } = _0x3cfa77;
  const _0x4aeca4 = _0xab44fc.join(" ");
  if (!_0x4aeca4) {
    return _0x54497a("\n✝️ *DIFASI BIBLE*\n\n" + ("*Usage:* `" + _0x592c21 + _0x17bef6 + " <book chapter:verse>`\n") + ("*Example:* `" + _0x592c21 + _0x17bef6 + " John 3:16`\n") + "");
  }
  await _0x54497a("📖 *Opening the Scriptures...*");
  try {
    const _0x5d4298 = "https://bible-api.com/" + encodeURIComponent(_0x4aeca4);
    const _0xd2476c = await axios.get(_0x5d4298);
    const _0x2fbe8f = _0xd2476c.data;
    const _0x397d72 = "\n📖 *THE HOLY BIBLE*\n\n" + ("📍 *Ref:* " + _0x2fbe8f.reference + "\n") + ("📜 *Ver:* " + _0x2fbe8f.verses.length + " verse(s)\n") + ("🌐 *Trans:* " + _0x2fbe8f.translation_name + "\n") + "\n\n" + (_0x2fbe8f.text.trim() + "\n") + "\n\n> _DIFASI BOT Spiritual Core_";
    await _0x54497a(_0x397d72);
  } catch (_0x3b66e2) {
    console.error("Bible command error:", _0x3b66e2);
    await _0x54497a("❌ *Error:* Could not find that reference. Ensure it is correct (e.g., Genesis 1:1).");
  }
};