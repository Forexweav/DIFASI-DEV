const fs = require("fs");
const path = require("path");
const {
  tmpdir
} = require("os");
const axios = require("axios");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  TelegraPh,
  UploadFileUgu
} = require("../lib/uploader");
const getMediaBuffer = async _0x48edb4 => {
  if (!_0x48edb4) {
    return null;
  }
  const _0x8fe5ef = [{
    key: "imageMessage",
    type: "image",
    ext: ".jpg"
  }, {
    key: "videoMessage",
    type: "video",
    ext: ".mp4"
  }, {
    key: "audioMessage",
    type: "audio",
    ext: ".mp3"
  }, {
    key: "stickerMessage",
    type: "sticker",
    ext: ".webp"
  }, {
    key: "documentMessage",
    type: "document",
    ext: null
  }];
  for (const {
    key: _0x1f3f24,
    type: _0x45acaf,
    ext: _0x510edd
  } of _0x8fe5ef) {
    if (!_0x48edb4[_0x1f3f24]) {
      continue;
    }
    const _0x5cb84b = await downloadContentFromMessage(_0x48edb4[_0x1f3f24], _0x45acaf);
    const _0x271299 = [];
    for await (const _0x148998 of _0x5cb84b) {
      _0x271299.push(_0x148998);
    }
    const _0x18d61f = _0x510edd || path.extname(_0x48edb4[_0x1f3f24]?.fileName || "") || ".bin";
    return {
      buffer: Buffer.concat(_0x271299),
      ext: _0x18d61f,
      type: _0x1f3f24
    };
  }
  return null;
};
module.exports = async _0x23fa12 => {
  const {
    sock: _0x2abf19,
    msg: _0x575951,
    jid: _0x427a50,
    quoted: _0x52ef8e,
    reply: _0x47714f,
    command: _0x5ce084
  } = _0x23fa12;
  let _0x2c2ced = await getMediaBuffer(_0x575951.message);
  if (!_0x2c2ced && _0x52ef8e?.message) {
    _0x2c2ced = await getMediaBuffer(_0x52ef8e.message);
  }
  if (!_0x2c2ced) {
    return _0x47714f("❌ Reply to media Video /audio /voicenote to " + _0x5ce084 + " It");
  }
  const _0xb6375a = ["audioMessage", "videoMessage", "imageMessage"];
  if (!_0xb6375a.includes(_0x2c2ced.type)) {
    return _0x47714f("❌ Reply to media Video /audio /voicenote to " + _0x5ce084 + " It");
  }
  const _0x7f2b72 = await _0x2abf19.sendMessage(_0x427a50, {
    text: "⏳ Please wait..."
  }, {
    quoted: _0x575951
  });
  const _0x5a8312 = Date.now();
  const _0x24ab71 = path.join(tmpdir(), "vanguard_" + _0x5ce084 + "_" + _0x5a8312 + _0x2c2ced.ext);
  try {
    fs.writeFileSync(_0x24ab71, _0x2c2ced.buffer);
    let _0x4b576e = "";
    const _0x198d39 = [".jpg", ".jpeg", ".png", ".webp"].includes(_0x2c2ced.ext);
    if (_0x198d39) {
      try {
        _0x4b576e = await TelegraPh(_0x24ab71);
      } catch (_0x923ccd) {
        const _0x545ae9 = await UploadFileUgu(_0x24ab71);
        _0x4b576e = typeof _0x545ae9 === "string" ? _0x545ae9 : _0x545ae9.url || _0x545ae9.url_full || "";
      }
    } else {
      const _0x3d121e = await UploadFileUgu(_0x24ab71);
      _0x4b576e = typeof _0x3d121e === "string" ? _0x3d121e : _0x3d121e.url || _0x3d121e.url_full || "";
    }
    if (!_0x4b576e) {
      await _0x2abf19.sendMessage(_0x427a50, {
        text: "❌ Upload failed — no URL returned.",
        edit: _0x7f2b72.key
      });
      return;
    }
    await _0x2abf19.sendMessage(_0x427a50, {
      text: "🔎 Scanning...",
      edit: _0x7f2b72.key
    });
    const {
      data: _0x4dcc75
    } = await axios.post("https://apis.xwolf.space/api/shazam/recognize", {
      url: _0x4b576e
    }, {
      timeout: 30000,
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (!_0x4dcc75.success || !_0x4dcc75.title) {
      await _0x2abf19.sendMessage(_0x427a50, {
        text: "❌ Could not identify the song. Try a clearer audio clip.",
        edit: _0x7f2b72.key
      });
      return;
    }
    const _0x59d813 = ["🎵 *" + _0x4dcc75.title + "*", "🎤 Artist: " + (_0x4dcc75.artist || "Unknown"), "💿 Album: " + (_0x4dcc75.album || "Unknown"), "🎼 Genre: " + (_0x4dcc75.genre || "Unknown"), "📅 Year: " + (_0x4dcc75.year || "Unknown")];
    if (_0x4dcc75.spotify) {
      _0x59d813.push("🎧 Spotify: " + _0x4dcc75.spotify);
    }
    await _0x2abf19.sendMessage(_0x427a50, {
      text: _0x59d813.join("\n"),
      edit: _0x7f2b72.key
    });
  } catch (_0x12dbdc) {
    await _0x2abf19.sendMessage(_0x427a50, {
      text: "❌ Error: " + (_0x12dbdc.response?.data?.message || _0x12dbdc.message),
      edit: _0x7f2b72.key
    });
  } finally {
    try {
      fs.unlinkSync(_0x24ab71);
    } catch (_0x4dbd81) {}
  }
};