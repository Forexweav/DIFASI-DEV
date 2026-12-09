const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const STATUS_JID = "status@broadcast";
const DEFAULT_CAPTION = "_DIFASI BOT is on Fire 🔥_";
module.exports = async _0x3e7547 => {
  const {
    reply: _0xee996c,
    sock: _0x19b133,
    msg: _0x5e4d95,
    quoted: _0x340e96,
    args: _0x5ad8cb,
    isSudo: _0x2033fa
  } = _0x3e7547;
  if (!_0x2033fa) {
    return _0xee996c("❌ Only sudo/owner can use this command!");
  }
  const _0x1dd928 = _0x5ad8cb.join(" ").trim();
  try {
    const _0x408ae8 = _0x340e96 || _0x5e4d95;
    const _0x1d1a6a = Object.keys(_0x408ae8.message || {})[0] || "";
    await _0xee996c("⏳ Posting to status...");
    if (!_0x340e96 || !_0x1d1a6a) {
      await _0x19b133.sendMessage(STATUS_JID, {
        text: _0x1dd928 || DEFAULT_CAPTION
      }, {
        statusJidList: []
      });
      return _0xee996c("✅ Text status posted!");
    }
    const _0x510088 = await downloadMediaMessage(_0x408ae8, "buffer");
    if (_0x1d1a6a === "imageMessage") {
      await _0x19b133.sendMessage(STATUS_JID, {
        image: _0x510088,
        caption: _0x1dd928 || _0x408ae8.message.imageMessage?.caption || DEFAULT_CAPTION
      }, {
        statusJidList: []
      });
      return _0xee996c("✅ Image status posted!");
    }
    if (_0x1d1a6a === "videoMessage") {
      await _0x19b133.sendMessage(STATUS_JID, {
        video: _0x510088,
        caption: _0x1dd928 || _0x408ae8.message.videoMessage?.caption || DEFAULT_CAPTION,
        mimetype: "video/mp4"
      }, {
        statusJidList: []
      });
      return _0xee996c("✅ Video status posted!");
    }
    if (_0x1d1a6a === "audioMessage") {
      await _0x19b133.sendMessage(STATUS_JID, {
        audio: _0x510088,
        mimetype: "audio/ogg; codecs=opus",
        ptt: _0x408ae8.message.audioMessage?.ptt || false
      }, {
        statusJidList: []
      });
      return _0xee996c("✅ Voice status posted!");
    }
    if (_0x1d1a6a === "stickerMessage") {
      await _0x19b133.sendMessage(STATUS_JID, {
        image: _0x510088
      }, {
        statusJidList: []
      });
      return _0xee996c("✅ Sticker status posted!");
    }
    return _0xee996c("❌ Unsupported media type for status.");
  } catch (_0x2d6f4b) {
    console.error("tostatus rc9 error:", _0x2d6f4b);
    return _0xee996c("❌ Failed: " + (_0x2d6f4b.output?.payload?.message || _0x2d6f4b.message));
  }
};