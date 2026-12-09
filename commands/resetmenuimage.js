const fs = require("fs");
const path = require("path");
const IMAGE_PATH = path.join(__dirname, "..", "assets", "botimage.jpg");
const BACKUP_PATH = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
module.exports = async _0x53fa7e => {
  const {
    sock: _0x38122f,
    msg: _0x30aa92,
    jid: _0x485713,
    isSudo: _0x4542e2
  } = _0x53fa7e;
  if (!_0x4542e2) {
    return _0x53fa7e.reply("❌ *Owner/Sudo only!*");
  }
  if (!fs.existsSync(BACKUP_PATH)) {
    return _0x53fa7e.reply("❌ *BACKUP NOT FOUND*\n*Current Menu Image Mantained:*\n`Try again Later`");
  }
  let _0x324eed;
  try {
    _0x324eed = await _0x38122f.sendMessage(_0x485713, {
      text: "Initialising ⏳…"
    }, {
      quoted: _0x30aa92
    });
  } catch (_0x34b272) {}
  try {
    if (fs.existsSync(IMAGE_PATH)) {
      fs.unlinkSync(IMAGE_PATH);
    }
    fs.copyFileSync(BACKUP_PATH, IMAGE_PATH);
    if (!fs.existsSync(IMAGE_PATH)) {
      throw new Error("File copy failed — image not found after write");
    }
    if (_0x324eed?.key) {
      try {
        await _0x38122f.sendMessage(_0x485713, {
          text: "✅ *Operation successful!*\n_Menu image restored to default. Send_ `" + (_0x53fa7e.prefix || ".") + "menu` _to preview._",
          edit: _0x324eed.key
        });
      } catch (_0x56e65e) {
        await _0x53fa7e.reply("✅ *Menu image restored to default!*");
      }
    } else {
      await _0x53fa7e.reply("✅ *Menu image restored to default!*");
    }
  } catch (_0x2b92c6) {
    if (_0x324eed?.key) {
      try {
        await _0x38122f.sendMessage(_0x485713, {
          text: "❌ *Failed:* *" + _0x2b92c6.message + "*",
          edit: _0x324eed.key
        });
      } catch (_0x202edd) {
        await _0x53fa7e.reply("❌ *Failed:* *" + _0x2b92c6.message + "*");
      }
    } else {
      await _0x53fa7e.reply("❌ *Failed:* *" + _0x2b92c6.message + "*");
    }
  }
};