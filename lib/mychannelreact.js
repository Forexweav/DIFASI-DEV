'use strict';

const CHANNEL_JID = process.env.NEWSLETTER_ID || "";
const EMOJIS = ["🩷", "🩵", "💚", "🖤", "💖", "❤️", "❤️‍🔥", "🤍", "💙", "🧡", "💜", "🤎", "💟"];
module.exports = async (_0x2db1e3, _0x219b31) => {
  try {
    if (!_0x219b31?.key) {
      return;
    }
    const _0x47a10b = _0x219b31.key.remoteJid;
    if (_0x47a10b !== CHANNEL_JID) {
      return;
    }
    if (_0x219b31.key.fromMe) {
      return;
    }
    const _0x41ea33 = _0x219b31.key.server_id || _0x219b31.key.id;
    if (!_0x41ea33) {
      return;
    }
    const _0x314fff = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    await new Promise(_0x3276a5 => setTimeout(_0x3276a5, 1500));
    await _0x2db1e3.newsletterReactMessage(_0x47a10b, String(_0x41ea33), _0x314fff);
    console.log(" Reacted To Channel With " + _0x314fff);
  } catch (_0x166442) {
    console.log("[MYCHANNEL ERROR]", _0x166442?.message || _0x166442);
  }
};