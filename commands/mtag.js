const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x543aaf => {
  const {
    sock: _0x261d12,
    msg: _0x2aafad,
    jid: _0x1a3bfc,
    fromGroup: _0x4bac4c,
    isSudo: _0x1d506e,
    quoted: _0x515c4a,
    reply: _0x363809
  } = _0x543aaf;
  if (!_0x4bac4c) {
    return _0x363809("❌ This command can only be used in groups!");
  }
  if (!_0x1d506e) {
    return _0x363809("❌ Only sudo/owner can use this command!");
  }
  try {
    if (!_0x515c4a?.message) {
      return _0x363809("❌ Reply to media (image/video/audio/sticker)");
    }
    const _0x5050cb = _0x515c4a.message;
    const _0x3c9a73 = Object.keys(_0x5050cb)[0];
    const _0x1c6ac1 = {
      stickerMessage: "sticker",
      imageMessage: "image",
      videoMessage: "video",
      audioMessage: "audio",
      documentMessage: "document"
    };
    const _0x4d30e1 = _0x1c6ac1[_0x3c9a73];
    if (!_0x4d30e1 || !_0x5050cb[_0x3c9a73]) {
      return _0x363809("❌ The replied message is not a supported media type!");
    }
    const _0x25e91c = _0x5050cb[_0x3c9a73];
    const _0xbbcce5 = await downloadContentFromMessage(_0x25e91c, _0x4d30e1);
    const _0x4b209b = [];
    for await (const _0x521975 of _0xbbcce5) {
      _0x4b209b.push(_0x521975);
    }
    const _0x138e9b = Buffer.concat(_0x4b209b);
    if (!_0x138e9b || _0x138e9b.length === 0) {
      return _0x363809("❌ Could not download media. The message may be an expired stub.");
    }
    const _0x1ce2a5 = await _0x261d12.groupMetadata(_0x1a3bfc);
    const _0x3ab11e = _0x1ce2a5.participants.map(_0x3c870b => _0x3c870b.id);
    const _0x3dec18 = {
      [_0x4d30e1]: _0x138e9b,
      mentions: _0x3ab11e
    };
    if (_0x25e91c.caption) {
      _0x3dec18.caption = _0x25e91c.caption;
    }
    if (_0x4d30e1 === "video") {
      _0x3dec18.mimetype = _0x25e91c.mimetype || "video/mp4";
    }
    if (_0x4d30e1 === "audio") {
      _0x3dec18.mimetype = _0x25e91c.mimetype || "audio/ogg; codecs=opus";
      _0x3dec18.ptt = _0x25e91c.ptt || false;
    }
    if (_0x4d30e1 === "document") {
      _0x3dec18.mimetype = _0x25e91c.mimetype || "application/octet-stream";
      _0x3dec18.fileName = _0x25e91c.fileName || "document";
    }
    await _0x261d12.sendMessage(_0x1a3bfc, _0x3dec18, {
      quoted: _0x2aafad
    });
  } catch (_0x510a5e) {
    console.error("[MTAG ERROR]", _0x510a5e);
    await _0x363809("❌ Failed to tag media: " + _0x510a5e.message);
  }
};