const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const STICKER_DIR = "./assets/stickers";
if (!fs.existsSync(STICKER_DIR)) {
  fs.mkdirSync(STICKER_DIR, {
    recursive: true
  });
}
const HASH_FILE = "./assets/sticker_hashes.json";
let savedHashes = new Set();
if (fs.existsSync(HASH_FILE)) {
  savedHashes = new Set(JSON.parse(fs.readFileSync(HASH_FILE)));
}
module.exports = async _0x4d8f22 => {
  const {
    sock: _0xe4e94e,
    msg: _0x109dc8,
    jid: _0x10da6a,
    quoted: _0x254589,
    reply: _0xd5a9fd
  } = _0x4d8f22;
  if (!_0x254589?.message?.stickerMessage) {
    return _0xd5a9fd("❌ Reply to a sticker to save it!\n_Usage: .ss (reply to sticker)_");
  }
  try {
    const _0x3a4040 = _0x254589.message.stickerMessage;
    const _0x4a82ee = await downloadSticker(_0x3a4040);
    const _0x34bc6e = crypto.createHash("sha256").update(_0x4a82ee).digest("hex");
    if (savedHashes.has(_0x34bc6e)) {
      return _0xd5a9fd("⚠️ Duplicate!\nAlready saved this sticker.");
    }
    const _0x170a3a = "STK-" + Date.now() + ".webp";
    const _0x3a2923 = path.join(STICKER_DIR, _0x170a3a);
    fs.writeFileSync(_0x3a2923, _0x4a82ee);
    savedHashes.add(_0x34bc6e);
    fs.writeFileSync(HASH_FILE, JSON.stringify([...savedHashes]));
    await _0xd5a9fd("✅ Saved to assets/stickers/\n📁 " + _0x170a3a + "\n📊 Total: " + savedHashes.size + " stickers");
  } catch (_0x20f653) {
    await _0xd5a9fd("❌ Failed to save: " + _0x20f653.message);
  }
};
async function downloadSticker(_0x5a31fb) {
  const _0x24c87c = await downloadContentFromMessage(_0x5a31fb, "sticker");
  let _0x4c42eb = Buffer.from([]);
  for await (const _0x1915c3 of _0x24c87c) {
    _0x4c42eb = Buffer.concat([_0x4c42eb, _0x1915c3]);
  }
  return _0x4c42eb;
}