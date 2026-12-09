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
const getMediaBuffer = async _0x276df7 => {
  if (!_0x276df7) {
    return null;
  }
  const _0x1a186e = [{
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
    key: _0x568c26,
    type: _0xd4d276,
    ext: _0x1fa5d
  } of _0x1a186e) {
    if (!_0x276df7[_0x568c26]) {
      continue;
    }
    const _0x4907da = await downloadContentFromMessage(_0x276df7[_0x568c26], _0xd4d276);
    const _0x372d64 = [];
    for await (const _0xa657bb of _0x4907da) {
      _0x372d64.push(_0xa657bb);
    }
    const _0x566677 = _0x1fa5d || path.extname(_0x276df7[_0x568c26]?.fileName || "") || ".bin";
    return {
      buffer: Buffer.concat(_0x372d64),
      ext: _0x566677
    };
  }
  return null;
};
const uploadToCatbox = async (_0x126419, _0x486275) => {
  const _0x1db15c = new FormData();
  _0x1db15c.append("reqtype", "fileupload");
  _0x1db15c.append("userhash", CATBOX_USERHASH);
  _0x1db15c.append("fileToUpload", fs.createReadStream(_0x126419), _0x486275);
  const _0x4c121c = await axios.post("https://catbox.moe/user/api.php", _0x1db15c, {
    headers: _0x1db15c.getHeaders(),
    timeout: 90000,
    maxContentLength: Infinity,
    maxBodyLength: Infinity,
    validateStatus: () => true
  });
  const _0x2507cc = String(_0x4c121c.data).trim();
  if (_0x4c121c.status !== 200 || !_0x2507cc.startsWith("https://")) {
    throw new Error("Catbox error (" + _0x4c121c.status + "): " + (_0x2507cc || "Empty response"));
  }
  return _0x2507cc;
};
module.exports = async _0x488848 => {
  const {
    sock: _0x8a1363,
    msg: _0x2bf24d,
    jid: _0x15193a,
    quoted: _0x5f46f7,
    reply: _0x28ab3a
  } = _0x488848;
  let _0x57a9fc = await getMediaBuffer(_0x2bf24d.message);
  if (!_0x57a9fc && _0x5f46f7?.message) {
    _0x57a9fc = await getMediaBuffer(_0x5f46f7.message);
  }
  if (!_0x57a9fc) {
    return _0x28ab3a("❌ Reply to an image, video, audio, sticker or document to upload it .\n_Supports: image, video, audio, sticker, document_");
  }
  const _0x5136da = config.botName || defaults.botName || "DIFASI BOT";
  const _0x57259b = Date.now();
  const _0x108db7 = path.join(tmpdir(), "vanguard_catbox_" + _0x57259b + _0x57a9fc.ext);
  const _0x52f1ee = "file" + _0x57a9fc.ext;
  try {
    fs.writeFileSync(_0x108db7, _0x57a9fc.buffer);
    await _0x28ab3a("⏳ *Uploading ...*");
    const _0x20aa6b = await uploadToCatbox(_0x108db7, _0x52f1ee);
    await _0x8a1363.sendMessage(_0x15193a, {
      text: "✅ *Uploaded Successfully*\n\n" + _0x20aa6b + "\n\n> _" + _0x5136da + "_"
    }, {
      quoted: _0x2bf24d
    });
  } catch (_0xe504bd) {
    console.error("[Catbox]", _0xe504bd.message);
    await _0x28ab3a("❌ Upload failed: " + _0xe504bd.message);
  } finally {
    try {
      fs.unlinkSync(_0x108db7);
    } catch (_0xb40308) {}
  }
};