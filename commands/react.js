const fs = require("fs");
const path = require("path");
const pino = require("pino");
const {
  generateWAMessage
} = require("@whiskeysockets/baileys");
async function sendStickerAnnotation(_0x4170c1, _0x44f7d5, _0x19a3cc, _0x34689a) {
  if (!_0x19a3cc?.length || _0x19a3cc.length < 50) {
    throw new Error("Invalid sticker buffer");
  }
  if (!_0x34689a?.id) {
    throw new Error("Missing parent message key");
  }
  const _0x4e25ed = await generateWAMessage(_0x44f7d5, {
    sticker: _0x19a3cc
  }, {
    logger: pino({
      level: "silent"
    }),
    upload: _0x4170c1.waUploadToServer,
    getMessage: async () => undefined
  });
  _0x4e25ed.message.messageContextInfo = _0x4e25ed.message.messageContextInfo || {};
  _0x4e25ed.message.messageContextInfo.messageAssociation = {
    associationType: 11,
    parentMessageKey: {
      remoteJid: _0x34689a.remoteJid || _0x44f7d5,
      fromMe: !!_0x34689a.fromMe,
      id: _0x34689a.id,
      ...(_0x34689a.participant ? {
        participant: _0x34689a.participant
      } : {})
    }
  };
  await _0x4170c1.relayMessage(_0x44f7d5, _0x4e25ed.message, {
    messageId: _0x4e25ed.key.id
  });
  return _0x4e25ed;
}
module.exports = async _0x13c042 => {
  const {
    sock: _0x46d963,
    msg: _0x4881e6,
    jid: _0x260357,
    args: _0x28202d,
    quoted: _0x585e3e,
    reply: _0x1e94b,
    react: _0x417579
  } = _0x13c042;
  let _0x458ae1 = _0x4881e6.key;
  if (_0x585e3e && _0x585e3e.stanzaId) {
    _0x458ae1 = {
      remoteJid: _0x260357,
      fromMe: false,
      id: _0x585e3e.stanzaId,
      participant: _0x585e3e.sender
    };
    const _0x552b57 = _0x46d963.user?.id?.split(":")[0].split("@")[0];
    const _0x17c9ee = _0x585e3e.sender?.split("@")[0].split(":")[0];
    if (_0x552b57 && _0x17c9ee && _0x552b57 === _0x17c9ee) {
      _0x458ae1.fromMe = true;
    }
  }
  let _0x4fbd19 = parseInt(_0x28202d[0], 10);
  if (isNaN(_0x4fbd19) || _0x4fbd19 < 1) {
    _0x4fbd19 = 1;
  }
  if (_0x4fbd19 > 15) {
    _0x4fbd19 = 15;
  }
  const _0xb0f727 = path.join(__dirname, "..", "assets", "stickers");
  let _0x4cf0ea = [];
  try {
    if (fs.existsSync(_0xb0f727)) {
      _0x4cf0ea = fs.readdirSync(_0xb0f727).filter(_0x24e74e => _0x24e74e.endsWith(".webp"));
    }
  } catch (_0x19638b) {
    console.error("[React Command] Directory read error:", _0x19638b);
  }
  if (_0x4cf0ea.length === 0) {
    return _0x1e94b("❌ No `.webp` stickers found in `assets/stickers`.");
  }
  try {
    await _0x417579("⏳");
    for (let _0x2337fa = 0; _0x2337fa < _0x4fbd19; _0x2337fa++) {
      const _0x5e5f7b = _0x4cf0ea[Math.floor(Math.random() * _0x4cf0ea.length)];
      const _0x377e56 = path.join(_0xb0f727, _0x5e5f7b);
      const _0x46dd35 = fs.readFileSync(_0x377e56);
      await sendStickerAnnotation(_0x46d963, _0x260357, _0x46dd35, _0x458ae1);
      if (_0x2337fa < _0x4fbd19 - 1) {
        await new Promise(_0x960105 => setTimeout(_0x960105, 400));
      }
    }
    await _0x417579("✅");
  } catch (_0x45ca18) {
    console.error("[React Command]", _0x45ca18);
    await _0x417579("❌");
    _0x1e94b("❌ Failed to send sticker reaction: " + _0x45ca18.message);
  }
};