'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const sharp = require("sharp");
module.exports = async function applyImageEffect(_0x259d34, _0x30842b) {
  const {
    sock: _0x5c2035,
    msg: _0x3d0d6a,
    jid: _0x3f684c,
    reply: _0x140d53,
    quoted: _0x26bffd,
    prefix: _0x4aa0d7,
    command: _0x3be5ee
  } = _0x259d34;
  const _0x502453 = _0x26bffd && _0x26bffd.message && (_0x26bffd.message.imageMessage || _0x26bffd.message.stickerMessage);
  const _0xa424a8 = _0x3d0d6a.message && (_0x3d0d6a.message.imageMessage || _0x3d0d6a.message.stickerMessage);
  if (!_0x502453 && !_0xa424a8) {
    const _0x2bf033 = _0x4aa0d7 === "none" || _0x4aa0d7 === "" || _0x4aa0d7 == null ? "" : _0x4aa0d7;
    const _0x44810c = "" + _0x2bf033 + _0x3be5ee;
    return _0x140d53("🖼️ *Usage:* Reply to an image/sticker with `" + _0x44810c + "`");
  }
  const _0x571f09 = _0x502453 ? _0x26bffd : _0x3d0d6a;
  try {
    const _0x5c38e9 = await downloadMediaMessage(_0x571f09, "buffer", {}, {
      logger: console
    });
    if (!_0x5c38e9) {
      throw new Error("Failed to download media");
    }
    let _0x460e85 = await _0x30842b(sharp(_0x5c38e9));
    _0x460e85 = await _0x460e85.jpeg({
      quality: 90
    }).toBuffer();
    await _0x5c2035.sendMessage(_0x3f684c, {
      image: _0x460e85,
      caption: "✨ *" + _0x3be5ee.toUpperCase() + "* applied."
    }, {
      quoted: _0x3d0d6a
    });
  } catch (_0x4a1fa2) {
    console.error("[IMG_" + _0x3be5ee.toUpperCase() + "]", _0x4a1fa2.message);
    return _0x140d53("❌ Failed to process image.\n_Reason: " + _0x4a1fa2.message + "_");
  }
};