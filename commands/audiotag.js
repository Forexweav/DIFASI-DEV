const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module.exports = async _0x1c9334 => {
  const {
    sock: _0x530d4a,
    msg: _0xba9a31,
    jid: _0x1ceee1,
    fromGroup: _0x413db7,
    isSudo: _0x55e294,
    quoted: _0x2a61dc,
    reply: _0x33eb14,
    args: _0x319542,
    prefix: _0x25a6eb,
    command: _0x5528c3
  } = _0x1c9334;
  if (!_0x55e294) {
    return _0x33eb14("❌ Only owner/sudo can use this command!");
  }
  const _0x24145b = _0x25a6eb === "none" || _0x25a6eb === "" ? "" : _0x25a6eb;
  let _0x2dedd4 = _0x413db7 ? _0x1ceee1 : null;
  let _0x341a31 = _0x319542.join(" ").trim();
  const _0x271f6a = _0x341a31.match(/\d+@g\.us/);
  if (_0x271f6a) {
    _0x2dedd4 = _0x271f6a[0];
    _0x341a31 = _0x341a31.replace(_0x2dedd4, "").trim();
  } else {
    const _0x3bd340 = _0x341a31.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x3bd340) {
      try {
        _0x2dedd4 = await _0x530d4a.groupAcceptInvite(_0x3bd340[1]);
        _0x341a31 = _0x341a31.replace(_0x3bd340[0], "").trim();
      } catch (_0xe59d00) {
        return _0x33eb14("❌ Invalid or expired group link!");
      }
    }
  }
  if (!_0x2dedd4) {
    return _0x33eb14("❌ Provide a group link or JID.\n*Usage:* `" + _0x24145b + _0x5528c3 + " [link/jid] [text]`");
  }
  if (!_0x2a61dc?.message) {
    return _0x33eb14("❌ Reply to an audio/voice note to tag the group!");
  }
  const _0x5c6ecd = _0x2a61dc.message;
  const _0x363047 = Object.keys(_0x5c6ecd)[0];
  if (_0x363047 !== "audioMessage") {
    return _0x33eb14("❌ The quoted message is not an audio file!");
  }
  try {
    const _0x2f79e7 = /\+?\d[\d\s]{7,18}\d/g;
    const _0x177fe6 = _0x341a31.match(_0x2f79e7) || [];
    let _0x3d0624 = _0x341a31;
    let _0x212b03 = [];
    for (let _0xde0a33 of _0x177fe6) {
      const _0x1621f7 = _0xde0a33.replace(/\D/g, "");
      if (_0x1621f7.length < 9 || _0x1621f7.length > 15) {
        continue;
      }
      _0x212b03.push(_0x1621f7);
      _0x3d0624 = _0x3d0624.replace(_0xde0a33, "@" + _0x1621f7);
    }
    _0x212b03 = [...new Set(_0x212b03)];
    const _0x5a1fff = await _0x530d4a.groupMetadata(_0x2dedd4);
    const _0x2aaf6d = _0x5a1fff.participants.map(_0x4824c0 => _0x4824c0.id);
    const _0x4437a5 = [..._0x2aaf6d, ..._0x212b03.map(_0x438ba8 => jidNormalizedUser(_0x438ba8 + "@s.whatsapp.net"))];
    const _0x41cd2e = await downloadContentFromMessage(_0x5c6ecd.audioMessage, "audio");
    const _0x39bb20 = [];
    for await (const _0x32f1ae of _0x41cd2e) {
      _0x39bb20.push(_0x32f1ae);
    }
    const _0x19ecee = Buffer.concat(_0x39bb20);
    if (!_0x19ecee || _0x19ecee.length === 0) {
      return _0x33eb14("❌ Failed to download audio.");
    }
    await _0x530d4a.sendMessage(_0x2dedd4, {
      audio: _0x19ecee,
      mimetype: _0x5c6ecd.audioMessage.mimetype || "audio/ogg; codecs=opus",
      ptt: _0x5c6ecd.audioMessage.ptt || false,
      mentions: _0x4437a5
    });
    if (_0x3d0624) {
      await _0x530d4a.sendMessage(_0x2dedd4, {
        text: _0x3d0624,
        mentions: _0x4437a5
      });
    }
    if (!_0x413db7) {
      await _0x33eb14("✅ Audio sent to group!\n👥 Tagged: " + _0x2aaf6d.length + " members.");
    }
  } catch (_0x2091cf) {
    console.error("[AUDIOTAG ERROR]", _0x2091cf);
    await _0x33eb14("❌ Failed: " + _0x2091cf.message);
  }
};