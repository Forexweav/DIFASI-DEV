const fs = require("fs");
const path = require("path");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x419605 = get();
  return _0x419605.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x1b7f2b => {
  const {
    sock: _0x47d683,
    msg: _0x1053cc,
    jid: _0x1a978c,
    quoted: _0x14b69c,
    isSudo: _0xfb6a8a
  } = _0x1b7f2b;
  if (!_0xfb6a8a) {
    return _0x1b7f2b.reply("❌ Owner/Sudo only!");
  }
  if (!_0x14b69c || !_0x14b69c.message) {
    return _0x1b7f2b.reply("📸 *Reply to an image to set it as this bot's menu image.*");
  }
  const _0x552ef8 = _0x14b69c.message;
  const _0x5e935f = _0x552ef8.imageMessage || _0x552ef8.viewOnceMessage?.message?.imageMessage;
  if (!_0x5e935f) {
    return _0x1b7f2b.reply("❌ *Only image files are accepted.*\n_Videos, stickers, documents — not allowed._");
  }
  const _0x1395ad = getBaseDir();
  const _0x4bc196 = path.join(_0x1395ad, "assets");
  const _0x195eb1 = path.join(_0x4bc196, "menuimage.jpg");
  try {
    let _0x2eac1e;
    try {
      _0x2eac1e = await _0x47d683.sendMessage(_0x1a978c, {
        text: "⏳ _Saving menu image..._"
      }, {
        quoted: _0x1053cc
      });
    } catch (_0x2d236a) {}
    if (!fs.existsSync(_0x4bc196)) {
      fs.mkdirSync(_0x4bc196, {
        recursive: true
      });
    }
    const _0x2da4cd = await downloadContentFromMessage(_0x5e935f, "image");
    const _0x588d59 = [];
    for await (const _0x483629 of _0x2da4cd) {
      _0x588d59.push(_0x483629);
    }
    const _0x4ed2cb = Buffer.concat(_0x588d59);
    if (!_0x4ed2cb || _0x4ed2cb.length === 0) {
      throw new Error("Downloaded buffer is empty");
    }
    fs.writeFileSync(_0x195eb1, _0x4ed2cb);
    if (_0x2eac1e?.key) {
      await _0x47d683.sendMessage(_0x1a978c, {
        text: "✅ Menu image updated for this bot.",
        edit: _0x2eac1e.key
      });
    } else {
      await _0x1b7f2b.reply("✅ Menu image updated for this bot.");
    }
  } catch (_0x40a104) {
    console.error("[SETMENUIMAGE]", _0x40a104);
    await _0x1b7f2b.reply("❌ Failed: " + _0x40a104.message);
  }
};