'use strict';

module.exports = async _0x1852d0 => {
  const {
    reply: _0x7db816,
    quoted: _0x3e0547,
    msg: _0x125a54,
    prefix: _0x5b1664,
    command: _0xec24fa
  } = _0x1852d0;
  const _0x2fd0ea = _0x5b1664 === "none" || _0x5b1664 === "" || _0x5b1664 == null ? "" : _0x5b1664;
  const _0x3b025f = "" + _0x2fd0ea + _0xec24fa;
  let _0x5b4424 = "";
  if (_0x3e0547?.message) {
    const _0x23d9db = _0x3e0547.message;
    _0x5b4424 = _0x23d9db.conversation || _0x23d9db.extendedTextMessage?.text || _0x23d9db.imageMessage?.caption || _0x23d9db.videoMessage?.caption || _0x23d9db.documentMessage?.caption || "";
  } else if (_0x125a54?.message) {
    const _0x3221f2 = _0x125a54.message;
    const _0x2be7d9 = _0x3221f2.conversation || _0x3221f2.extendedTextMessage?.text || _0x3221f2.imageMessage?.caption || _0x3221f2.videoMessage?.caption || _0x3221f2.documentMessage?.caption || "";
    _0x5b4424 = _0x2be7d9.replace(/^\S+\s?/, "");
  }
  if (!_0x5b4424.trim()) {
    return _0x7db816("📑 *Newline Count*\n\nUsage: `" + _0x3b025f + " <text>`\nOr reply to any message/media with a caption.");
  }
  const _0xd2d4ab = (_0x5b4424.match(/\n/g) || []).length;
  const _0x4af1a6 = _0x5b4424.split("\n").length;
  return _0x7db816("📑 *Newline Count*\n\n↩️ *Newlines:* " + _0xd2d4ab + "\n📄 *Total Lines:* " + _0x4af1a6);
};