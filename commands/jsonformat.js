'use strict';

module.exports = async _0x1b82cf => {
  const {
    args: _0x6c700a,
    reply: _0x4c27a4,
    quoted: _0x334673,
    prefix: _0x4a469b,
    command: _0x3975a1
  } = _0x1b82cf;
  let _0x1dc4b9 = _0x6c700a.join(" ") || _0x334673?.message?.conversation || _0x334673?.message?.extendedTextMessage?.text;
  if (!_0x1dc4b9) {
    return _0x4c27a4("Usage: " + _0x4a469b + _0x3975a1 + " {\"json\":\"here\"}");
  }
  try {
    const _0x5cb6be = JSON.parse(_0x1dc4b9);
    return _0x4c27a4("```json\n" + JSON.stringify(_0x5cb6be, null, 2) + "\n```");
  } catch (_0x351ff4) {
    return _0x4c27a4("❌ Invalid JSON format.");
  }
};