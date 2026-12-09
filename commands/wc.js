'use strict';

module.exports = async _0x1aa9ef => {
  const {
    args: _0x594ddd,
    reply: _0x177ff6,
    quoted: _0x4738b0
  } = _0x1aa9ef;
  let _0x471daf = _0x594ddd.join(" ") || _0x4738b0?.message?.conversation || _0x4738b0?.message?.extendedTextMessage?.text;
  if (!_0x471daf) {
    return _0x177ff6("❌ Provide text or reply to a message.");
  }
  const _0x476741 = _0x471daf.trim().split(/\s+/).length;
  const _0x2e697c = _0x471daf.length;
  const _0x16d8b8 = _0x471daf.split("\n").length;
  return _0x177ff6("📝 *Text Statistics*\n\n📖 *Words:* " + _0x476741 + "\n🔤 *Characters:* " + _0x2e697c + "\n📑 *Lines:* " + _0x16d8b8);
};