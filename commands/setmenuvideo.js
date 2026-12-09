const fs = require("fs");
const path = require("path");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x3eeb92 = get();
  return _0x3eeb92.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x3f9521 => {
  const {
    sock: _0x85dc90,
    msg: _0x551f1e,
    jid: _0x5f5395,
    isSudo: _0x426b96
  } = _0x3f9521;
  if (!_0x426b96) {
    return _0x3f9521.reply("❌ Only owner/sudo can use this command!");
  }
  const _0x2ff2f4 = _0x551f1e.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  if (!_0x2ff2f4) {
    return _0x3f9521.reply("❌ Reply to a video message to set it as the menu video.");
  }
  const _0x1a0e1f = _0x2ff2f4.videoMessage;
  if (!_0x1a0e1f) {
    return _0x3f9521.reply("❌ The replied message is not a video.");
  }
  if (_0x1a0e1f.seconds && _0x1a0e1f.seconds > 30) {
    return _0x3f9521.reply("❌ Video is too long (" + _0x1a0e1f.seconds + "s). Maximum duration is 30 seconds.");
  }
  const _0xf6ee07 = _0x1a0e1f.fileLength;
  if (_0xf6ee07 && _0xf6ee07 > 20971520) {
    return _0x3f9521.reply("❌ Video is too large (" + (_0xf6ee07 / 1024 / 1024).toFixed(1) + " MB). Maximum size is 20 MB.");
  }
  const _0x10b876 = getBaseDir();
  const _0x29f697 = path.join(_0x10b876, "assets");
  const _0x1d9a0e = path.join(_0x29f697, "menuvideo.mp4");
  try {
    const _0x35d412 = await downloadMediaMessage({
      key: _0x551f1e.key,
      message: {
        videoMessage: _0x1a0e1f
      }
    }, "buffer", {}, {
      logger: {
        info: () => {},
        debug: () => {},
        warn: () => {}
      }
    });
    if (!_0x35d412 || _0x35d412.length === 0) {
      throw new Error("Downloaded buffer is empty");
    }
    if (_0x35d412.length > 20971520) {
      return _0x3f9521.reply("❌ Downloaded video is too large (" + (_0x35d412.length / 1024 / 1024).toFixed(1) + " MB).");
    }
    if (!fs.existsSync(_0x29f697)) {
      fs.mkdirSync(_0x29f697, {
        recursive: true
      });
    }
    fs.writeFileSync(_0x1d9a0e, _0x35d412);
    await _0x3f9521.reply("✅ Menu video updated for this bot. It will now appear in menu style 7.");
  } catch (_0x5b629c) {
    console.error("[SETMENUVIDEO]", _0x5b629c);
    await _0x3f9521.reply("❌ Failed to download/save the video: " + _0x5b629c.message);
  }
};