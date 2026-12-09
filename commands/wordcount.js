'use strict';

module.exports = async _0x931e47 => {
  const {
    reply: _0x43eb62,
    quoted: _0x3729a1,
    msg: _0x2b11f4,
    prefix: _0x580598,
    command: _0x40968d
  } = _0x931e47;
  const _0xa72aa4 = _0x580598 === "none" || _0x580598 === "" || _0x580598 == null ? "" : _0x580598;
  const _0x3faa74 = "" + _0xa72aa4 + _0x40968d;
  let _0x42722d = "";
  if (_0x3729a1?.message) {
    const _0x3f621d = _0x3729a1.message;
    _0x42722d = _0x3f621d.conversation || _0x3f621d.extendedTextMessage?.text || _0x3f621d.imageMessage?.caption || _0x3f621d.videoMessage?.caption || _0x3f621d.documentMessage?.caption || "";
  } else if (_0x2b11f4?.message) {
    const _0xaf4394 = _0x2b11f4.message;
    const _0x392805 = _0xaf4394.conversation || _0xaf4394.extendedTextMessage?.text || _0xaf4394.imageMessage?.caption || _0xaf4394.videoMessage?.caption || _0xaf4394.documentMessage?.caption || "";
    _0x42722d = _0x392805.replace(/^\S+\s?/, "");
  }
  if (!_0x42722d.trim()) {
    return _0x43eb62("🔤 *Word Count*\n\nUsage: `" + _0x3faa74 + " <text>`\nOr reply to any message/media with a caption.");
  }
  const _0x26fa05 = _0x42722d.trim().split(/\s+/).filter(_0x5784f6 => _0x5784f6.length > 0);
  return _0x43eb62("🔤 *Word Count*\n\n📊 *Total Words:* " + _0x26fa05.length);
};