const fs = require("fs");
const path = require("path");
const IMAGE_PATH = path.join(__dirname, "..", "assets", "botimage.jpg");
const BACKUP_PATH = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
module.exports = async _0x2c4ea8 => {
  const {
    sock: _0x341694,
    msg: _0x6511e9,
    jid: _0x4dd742,
    isSudo: _0x5cfb54
  } = _0x2c4ea8;
  if (!_0x5cfb54) {
    return _0x2c4ea8.reply("❌ *Owner/Sudo only!*");
  }
  if (!fs.existsSync(BACKUP_PATH)) {
    return _0x2c4ea8.reply("❌ *BACKUP NOT FOUND*\n*Current Menu Image Mantained:*\n`Try again Later`");
  }
  let _0x1bdb6f;
  try {
    _0x1bdb6f = await _0x341694.sendMessage(_0x4dd742, {
      text: "Initialising ⏳…"
    }, {
      quoted: _0x6511e9
    });
  } catch (_0x46ec46) {}
  try {
    if (fs.existsSync(IMAGE_PATH)) {
      fs.unlinkSync(IMAGE_PATH);
    }
    fs.copyFileSync(BACKUP_PATH, IMAGE_PATH);
    if (!fs.existsSync(IMAGE_PATH)) {
      throw new Error("File copy failed — image not found after write");
    }
    if (_0x1bdb6f?.key) {
      try {
        await _0x341694.sendMessage(_0x4dd742, {
          text: "✅ *Operation successful!*\n_Menu image restored to default. Send_ `" + (_0x2c4ea8.prefix || ".") + "menu` _to preview._",
          edit: _0x1bdb6f.key
        });
      } catch (_0x54c73e) {
        await _0x2c4ea8.reply("✅ *Menu image restored to default!*");
      }
    } else {
      await _0x2c4ea8.reply("✅ *Menu image restored to default!*");
    }
  } catch (_0x5727c9) {
    if (_0x1bdb6f?.key) {
      try {
        await _0x341694.sendMessage(_0x4dd742, {
          text: "❌ *Failed:* *" + _0x5727c9.message + "*",
          edit: _0x1bdb6f.key
        });
      } catch (_0x166b43) {
        await _0x2c4ea8.reply("❌ *Failed:* *" + _0x5727c9.message + "*");
      }
    } else {
      await _0x2c4ea8.reply("❌ *Failed:* *" + _0x5727c9.message + "*");
    }
  }
};