'use strict';

module.exports = async _0x2038c7 => {
  const {
    reply: _0x10063e,
    quoted: _0x45f09c,
    msg: _0xf192f3,
    prefix: _0x1153b5,
    command: _0x59fefb
  } = _0x2038c7;
  const _0x4f01af = _0x1153b5 === "none" || _0x1153b5 === "" || _0x1153b5 == null ? "" : _0x1153b5;
  const _0x579b0a = "" + _0x4f01af + _0x59fefb;
  let _0x5c55ae = "";
  if (_0x45f09c?.message) {
    const _0x4ffdd5 = _0x45f09c.message;
    _0x5c55ae = _0x4ffdd5.conversation || _0x4ffdd5.extendedTextMessage?.text || _0x4ffdd5.imageMessage?.caption || _0x4ffdd5.videoMessage?.caption || _0x4ffdd5.documentMessage?.caption || "";
  } else if (_0xf192f3?.message) {
    const _0x35e798 = _0xf192f3.message;
    const _0x2adf4e = _0x35e798.conversation || _0x35e798.extendedTextMessage?.text || _0x35e798.imageMessage?.caption || _0x35e798.videoMessage?.caption || _0x35e798.documentMessage?.caption || "";
    _0x5c55ae = _0x2adf4e.replace(/^\S+\s?/, "");
  }
  if (!_0x5c55ae.trim()) {
    return _0x10063e("📏 *Raw Count*\n\nUsage: `" + _0x579b0a + " <text>`\nOr reply to any message/media with a caption.");
  }
  const _0x19cd45 = _0x5c55ae.length;
  const _0x159115 = Buffer.byteLength(_0x5c55ae, "utf8");
  const _0x49a847 = (_0x5c55ae.match(/ /g) || []).length;
  const _0x3771d1 = (_0x5c55ae.match(/\t/g) || []).length;
  const _0x3fb3dc = (_0x5c55ae.match(/\n/g) || []).length;
  return _0x10063e("📏 *Raw Character Count*\n\n" + ("🔤 *Characters:* " + _0x19cd45 + "\n") + ("💾 *Bytes (UTF-8):* " + _0x159115 + "\n") + ("␣ *Spaces:* " + _0x49a847 + "\n") + ("⇥ *Tabs:* " + _0x3771d1 + "\n") + ("↩️ *Newlines:* " + _0x3fb3dc));
};