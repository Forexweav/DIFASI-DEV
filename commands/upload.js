const fs = require("fs");
const path = require("path");
const {
  tmpdir
} = require("os");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  TelegraPh,
  UploadFileUgu
} = require("../lib/uploader");
const config = require("../config");
const defaults = require("../defaults");
const getMediaBuffer = async _0x9df3fd => {
  if (!_0x9df3fd) {
    return null;
  }
  const _0x4892bb = [{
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
    key: _0x583605,
    type: _0xd2e59c,
    ext: _0x2f9f62
  } of _0x4892bb) {
    if (!_0x9df3fd[_0x583605]) {
      continue;
    }
    const _0x2fbd6d = await downloadContentFromMessage(_0x9df3fd[_0x583605], _0xd2e59c);
    const _0x155ef1 = [];
    for await (const _0x4a6d73 of _0x2fbd6d) {
      _0x155ef1.push(_0x4a6d73);
    }
    const _0xe459c8 = _0x2f9f62 || path.extname(_0x9df3fd[_0x583605]?.fileName || "") || ".bin";
    return {
      buffer: Buffer.concat(_0x155ef1),
      ext: _0xe459c8
    };
  }
  return null;
};
module.exports = async _0x1b3334 => {
  const {
    sock: _0x1f31e7,
    msg: _0x8e7406,
    jid: _0x2fd732,
    quoted: _0x3d9ea6,
    reply: _0x2c9689
  } = _0x1b3334;
  let _0x5064cf = await getMediaBuffer(_0x8e7406.message);
  if (!_0x5064cf && _0x3d9ea6?.message) {
    _0x5064cf = await getMediaBuffer(_0x3d9ea6.message);
  }
  if (!_0x5064cf) {
    return _0x2c9689("❌ Send or reply to a media file to get a URL!\n_Supports: image, video, audio, sticker, document_");
  }
  const _0x1c0aff = config.botName || defaults.botName || "DIFASI BOT";
  const _0x2ae6f = await _0x1f31e7.sendMessage(_0x2fd732, {
    text: "⏳ *Uploading...*"
  }, {
    quoted: _0x8e7406
  });
  const _0x1932d2 = Date.now();
  const _0x400adc = path.join(tmpdir(), "vanguard_upload_" + _0x1932d2 + _0x5064cf.ext);
  try {
    fs.writeFileSync(_0x400adc, _0x5064cf.buffer);
    let _0xdc1a41 = "";
    const _0x3f574e = [".jpg", ".jpeg", ".png", ".webp"].includes(_0x5064cf.ext);
    if (_0x3f574e) {
      try {
        _0xdc1a41 = await TelegraPh(_0x400adc);
      } catch (_0x4a6e27) {
        const _0x3954b4 = await UploadFileUgu(_0x400adc);
        _0xdc1a41 = typeof _0x3954b4 === "string" ? _0x3954b4 : _0x3954b4.url || _0x3954b4.url_full || "";
      }
    } else {
      const _0x406fe7 = await UploadFileUgu(_0x400adc);
      _0xdc1a41 = typeof _0x406fe7 === "string" ? _0x406fe7 : _0x406fe7.url || _0x406fe7.url_full || "";
    }
    if (!_0xdc1a41) {
      return _0x2c9689("❌ Upload failed — no URL returned.");
    }
    await _0x1f31e7.sendMessage(_0x2fd732, {
      text: _0xdc1a41,
      edit: _0x2ae6f.key
    });
    await _0x1f31e7.sendMessage(_0x2fd732, {
      text: "✅ *Uploaded Successfully*\n> *_" + _0x1c0aff + " is on Fire 🔥_*"
    }, {
      quoted: _0x2ae6f
    });
  } catch (_0x18580d) {
    await _0x2c9689("❌ Upload failed: " + _0x18580d.message);
  } finally {
    try {
      fs.unlinkSync(_0x400adc);
    } catch (_0x2b8b3a) {}
  }
};