const fs = require("fs");
const path = require("path");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x4b04fa = get();
  return _0x4b04fa.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x4cd1b1 => {
  const {
    sock: _0x82c9c0,
    msg: _0x480b33,
    jid: _0x3b9146,
    quoted: _0x31fa7b,
    isSudo: _0xff9729
  } = _0x4cd1b1;
  if (!_0xff9729) {
    return _0x4cd1b1.reply("❌ Owner/Sudo only!");
  }
  if (!_0x31fa7b || !_0x31fa7b.message) {
    return _0x4cd1b1.reply("📸 *Reply to an image to set it as this bot's menu image.*");
  }
  const _0x2a3141 = _0x31fa7b.message;
  const _0x5d0437 = _0x2a3141.imageMessage || _0x2a3141.viewOnceMessage?.message?.imageMessage;
  if (!_0x5d0437) {
    return _0x4cd1b1.reply("❌ *Only image files are accepted.*\n_Videos, stickers, documents — not allowed._");
  }
  const _0x34ba69 = getBaseDir();
  const _0x25aa01 = path.join(_0x34ba69, "assets");
  const _0x37866f = path.join(_0x25aa01, "menuimage.jpg");
  try {
    let _0x4a3dfe;
    try {
      _0x4a3dfe = await _0x82c9c0.sendMessage(_0x3b9146, {
        text: "⏳ _Saving menu image..._"
      }, {
        quoted: _0x480b33
      });
    } catch (_0x4c458d) {}
    if (!fs.existsSync(_0x25aa01)) {
      fs.mkdirSync(_0x25aa01, {
        recursive: true
      });
    }
    const _0x12fd89 = await downloadContentFromMessage(_0x5d0437, "image");
    const _0x4b8777 = [];
    for await (const _0x325482 of _0x12fd89) {
      _0x4b8777.push(_0x325482);
    }
    const _0xdc514c = Buffer.concat(_0x4b8777);
    if (!_0xdc514c || _0xdc514c.length === 0) {
      throw new Error("Downloaded buffer is empty");
    }
    fs.writeFileSync(_0x37866f, _0xdc514c);
    if (_0x4a3dfe?.key) {
      await _0x82c9c0.sendMessage(_0x3b9146, {
        text: "✅ Menu image updated for this bot.",
        edit: _0x4a3dfe.key
      });
    } else {
      await _0x4cd1b1.reply("✅ Menu image updated for this bot.");
    }
  } catch (_0x1929f1) {
    console.error("[SETMENUIMAGE]", _0x1929f1);
    await _0x4cd1b1.reply("❌ Failed: " + _0x1929f1.message);
  }
};