const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x41b620 => {
  const {
    sock: _0x2f55eb,
    msg: _0x12a81f,
    jid: _0x168e06,
    quoted: _0x4e98d7,
    reply: _0x5b3aa1
  } = _0x41b620;
  if (!_0x4e98d7?.message?.stickerMessage) {
    return _0x5b3aa1("❌ Reply to a sticker to steal it!\n_Usage: .steal (reply to sticker)_");
  }
  try {
    const _0x3d9f16 = await downloadContentFromMessage(_0x4e98d7.message.stickerMessage, "sticker");
    let _0x54533d = Buffer.from([]);
    for await (const _0x1b422d of _0x3d9f16) {
      _0x54533d = Buffer.concat([_0x54533d, _0x1b422d]);
    }
    await _0x2f55eb.sendMessage(_0x168e06, {
      sticker: _0x54533d
    }, {
      quoted: _0x12a81f
    });
  } catch (_0x2f56bd) {
    await _0x5b3aa1("❌ Failed to steal sticker: " + _0x2f56bd.message);
  }
};