const {
  downloadContentFromMessage,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
module.exports = async _0x5a28c4 => {
  const {
    sock: _0x5b1bc4,
    msg: _0x240ac8,
    jid: _0x29025b,
    fromGroup: _0x59aae6,
    isSudo: _0x2b3b50,
    quoted: _0x1adea8,
    reply: _0x56c316,
    args: _0x29045b,
    prefix: _0x2fa5ad,
    command: _0x30a26e
  } = _0x5a28c4;
  if (!_0x2b3b50) {
    return _0x56c316("❌ Only owner/sudo can use this command!");
  }
  const _0x2e3a95 = _0x2fa5ad === "none" || _0x2fa5ad === "" ? "" : _0x2fa5ad;
  let _0x5d6f16 = _0x59aae6 ? _0x29025b : null;
  let _0x57b5b8 = _0x29045b.join(" ").trim();
  const _0x2cd684 = _0x57b5b8.match(/\d+@g\.us/);
  if (_0x2cd684) {
    _0x5d6f16 = _0x2cd684[0];
    _0x57b5b8 = _0x57b5b8.replace(_0x5d6f16, "").trim();
  } else {
    const _0x2df4a5 = _0x57b5b8.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x2df4a5) {
      try {
        _0x5d6f16 = await _0x5b1bc4.groupAcceptInvite(_0x2df4a5[1]);
        _0x57b5b8 = _0x57b5b8.replace(_0x2df4a5[0], "").trim();
      } catch (_0xccadaa) {
        return _0x56c316("❌ Invalid or expired group link!");
      }
    }
  }
  if (!_0x5d6f16) {
    return _0x56c316("❌ Provide a group link or JID since you are in DM.\n*Usage:* `" + _0x2e3a95 + _0x30a26e + " [link/jid] [text]`");
  }
  if (!_0x1adea8?.message) {
    return _0x56c316("❌ Reply to a sticker to tag the group!");
  }
  const _0x40481b = _0x1adea8.message;
  const _0x22371d = Object.keys(_0x40481b)[0];
  if (_0x22371d !== "stickerMessage") {
    return _0x56c316("❌ The quoted message is not a sticker!");
  }
  try {
    const _0x5079c9 = /\+?\d[\d\s]{7,18}\d/g;
    const _0x7182f0 = _0x57b5b8.match(_0x5079c9) || [];
    let _0x399f06 = _0x57b5b8;
    let _0x1503ff = [];
    for (let _0x491140 of _0x7182f0) {
      const _0x3cee4b = _0x491140.replace(/\D/g, "");
      if (_0x3cee4b.length < 9 || _0x3cee4b.length > 15) {
        continue;
      }
      _0x1503ff.push(_0x3cee4b);
      _0x399f06 = _0x399f06.replace(_0x491140, "@" + _0x3cee4b);
    }
    _0x1503ff = [...new Set(_0x1503ff)];
    const _0x2d06d4 = await _0x5b1bc4.groupMetadata(_0x5d6f16);
    const _0x5c9d88 = _0x2d06d4.participants.map(_0x4fc9a6 => _0x4fc9a6.id);
    const _0x342b21 = [..._0x5c9d88, ..._0x1503ff.map(_0x4fad14 => jidNormalizedUser(_0x4fad14 + "@s.whatsapp.net"))];
    const _0x5a3095 = await downloadContentFromMessage(_0x40481b.stickerMessage, "sticker");
    const _0xc9f246 = [];
    for await (const _0x3893df of _0x5a3095) {
      _0xc9f246.push(_0x3893df);
    }
    const _0x1036de = Buffer.concat(_0xc9f246);
    if (!_0x1036de || _0x1036de.length === 0) {
      return _0x56c316("❌ Failed to download sticker.");
    }
    await _0x5b1bc4.sendMessage(_0x5d6f16, {
      sticker: _0x1036de,
      mentions: _0x342b21
    });
    if (_0x399f06) {
      await _0x5b1bc4.sendMessage(_0x5d6f16, {
        text: _0x399f06,
        mentions: _0x342b21
      });
    }
    if (!_0x59aae6) {
      await _0x56c316("✅ Sticker sent to group!\n👥 Tagged: " + _0x5c9d88.length + " members.");
    }
  } catch (_0x453e07) {
    console.error("[STICKERTAG ERROR]", _0x453e07);
    await _0x56c316("❌ Failed: " + _0x453e07.message);
  }
};