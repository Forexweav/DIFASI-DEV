const fs = require("fs");
const path = require("path");
const axios = require("axios");
const FormData = require("form-data");
const {
  tmpdir
} = require("os");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const config = require("../config");
const defaults = require("../defaults");
const CATBOX_USERHASH = "f7ed04e68f9e71c448096caff";
const getMediaBuffer = async _0x42ccee => {
  if (!_0x42ccee) {
    return null;
  }
  const _0x30eb30 = [{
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
    key: _0x599cb0,
    type: _0x16ab71,
    ext: _0xe881ff
  } of _0x30eb30) {
    if (!_0x42ccee[_0x599cb0]) {
      continue;
    }
    const _0x3429d4 = await downloadContentFromMessage(_0x42ccee[_0x599cb0], _0x16ab71);
    const _0x1eeec2 = [];
    for await (const _0x5d22ac of _0x3429d4) {
      _0x1eeec2.push(_0x5d22ac);
    }
    const _0xe7a792 = _0xe881ff || path.extname(_0x42ccee[_0x599cb0]?.fileName || "") || ".bin";
    return {
      buffer: Buffer.concat(_0x1eeec2),
      ext: _0xe7a792
    };
  }
  return null;
};
const uploadToCatbox = async (_0x1a21c2, _0xce4830) => {
  const _0x12fc43 = new FormData();
  _0x12fc43.append("reqtype", "fileupload");
  _0x12fc43.append("userhash", CATBOX_USERHASH);
  _0x12fc43.append("fileToUpload", fs.createReadStream(_0x1a21c2), _0xce4830);
  const _0x1d1e8f = await axios.post("https://catbox.moe/user/api.php", _0x12fc43, {
    headers: _0x12fc43.getHeaders(),
    timeout: 90000,
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
    validateStatus: () => true
  });
  const _0x4b4c59 = String(_0x1d1e8f.data).trim();
  if (_0x1d1e8f.status !== 200 || !_0x4b4c59.startsWith("https://")) {
    throw new Error("Catbox error (" + _0x1d1e8f.status + "): " + (_0x4b4c59 || "Empty response"));
  }
  return _0x4b4c59;
};
module.exports = async _0x1f4bfb => {
  const {
    sock: _0x28aaa8,
    msg: _0x3c88a7,
    jid: _0x5c51f5,
    quoted: _0x1aa3a2,
    reply: _0x327773
  } = _0x1f4bfb;
  let _0x5461e2 = await getMediaBuffer(_0x3c88a7.message);
  if (!_0x5461e2 && _0x1aa3a2?.message) {
    _0x5461e2 = await getMediaBuffer(_0x1aa3a2.message);
  }
  if (!_0x5461e2) {
    return _0x327773("❌ Reply to an image, video, audio, sticker or document to upload it .\n_Supports: image, video, audio, sticker, document_");
  }
  const _0x22deb9 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x429e38 = Date.now();
  const _0x372682 = path.join(tmpdir(), "vanguard_catbox_" + _0x429e38 + _0x5461e2.ext);
  const _0x3947d5 = "file" + _0x5461e2.ext;
  try {
    fs.writeFileSync(_0x372682, _0x5461e2.buffer);
    await _0x327773("⏳ *Uploading ...*");
    const _0x18eb26 = await uploadToCatbox(_0x372682, _0x3947d5);
    await _0x28aaa8.sendMessage(_0x5c51f5, {
      text: "✅ *Uploaded Successfully*\n\n" + _0x18eb26 + "\n\n> _" + _0x22deb9 + "_"
    }, {
      quoted: _0x3c88a7
    });
  } catch (_0x11c1f9) {
    console.error("[Catbox]", _0x11c1f9.message);
    await _0x327773("❌ Upload failed: " + _0x11c1f9.message);
  } finally {
    try {
      fs.unlinkSync(_0x372682);
    } catch (_0x8c9ee4) {}
  }
};