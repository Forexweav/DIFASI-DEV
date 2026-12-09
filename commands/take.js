const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x16f3e8 => {
  const {
    sock: _0x21370e,
    msg: _0x355858,
    jid: _0x2dd0ca,
    quoted: _0xcd2e56,
    reply: _0x1e9aee
  } = _0x16f3e8;
  if (!_0xcd2e56?.message?.stickerMessage) {
    return _0x1e9aee("❌ Reply to a sticker to take it!\n_Usage: .take (reply to sticker)_");
  }
  try {
    const _0x352dbf = await downloadContentFromMessage(_0xcd2e56.message.stickerMessage, "sticker");
    let _0xc7f475 = Buffer.from([]);
    for await (const _0x31313e of _0x352dbf) {
      _0xc7f475 = Buffer.concat([_0xc7f475, _0x31313e]);
    }
    await _0x21370e.sendMessage(_0x2dd0ca, {
      sticker: _0xc7f475
    }, {
      quoted: _0x355858
    });
  } catch (_0x1d805b) {
    await _0x1e9aee("❌ Failed to take sticker: " + _0x1d805b.message);
  }
};