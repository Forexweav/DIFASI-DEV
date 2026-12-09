const fs = require("fs");
const path = require("path");
const STICKER_DIR = path.join(__dirname, "..", "src", "stickers");
const DB_FILE = path.join(STICKER_DIR, "stickers.json");
module.exports = async _0x503501 => {
  const {
    reply: _0x26f46e,
    isSudo: _0x1d3ec8
  } = _0x503501;
  if (!_0x1d3ec8) {
    return _0x26f46e("❌ Only sudo/owner can clear sticker commands.");
  }
  try {
    fs.writeFileSync(DB_FILE, "{}");
    if (fs.existsSync(STICKER_DIR)) {
      for (const _0x57f250 of fs.readdirSync(STICKER_DIR)) {
        if (_0x57f250.endsWith(".webp")) {
          fs.unlinkSync(path.join(STICKER_DIR, _0x57f250));
        }
      }
    }
    return _0x26f46e("🧹 All sticker commands have been cleared.");
  } catch (_0x31a66f) {
    return _0x26f46e("❌ Failed to clear sticker commands: " + _0x31a66f.message);
  }
};