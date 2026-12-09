const fs = require("fs");
const path = require("path");
const {
  listMappings
} = require("../lib/stickerCmdHelper");
const STICKER_DIR = path.join(__dirname, "..", "src", "stickers");
module.exports = async _0x163dc2 => {
  const {
    sock: _0x51f6b9,
    jid: _0x3d737f,
    msg: _0x46c51b,
    reply: _0xbfa90b
  } = _0x163dc2;
  const _0x364aae = listMappings();
  if (!_0x364aae.length) {
    return _0xbfa90b("📋 No sticker commands registered.");
  }
  for (const _0x12a8da of _0x364aae) {
    const _0x51b2e2 = path.join(STICKER_DIR, _0x12a8da.file);
    if (!fs.existsSync(_0x51b2e2)) {
      continue;
    }
    const _0x49835f = fs.readFileSync(_0x51b2e2);
    await _0x51f6b9.sendMessage(_0x3d737f, {
      sticker: _0x49835f,
      caption: "🧷 Command: *." + _0x12a8da.command + "*"
    }, {
      quoted: _0x46c51b
    });
  }
};