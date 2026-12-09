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
  UploadFileUgu
} = require("../lib/uploader");
const config = require("../config");
const defaults = require("../defaults");
const getMediaBuffer = async _0x42f09a => {
  if (!_0x42f09a) {
    return null;
  }
  if (_0x42f09a.imageMessage) {
    const _0x520f76 = await downloadContentFromMessage(_0x42f09a.imageMessage, "image");
    const _0x579f1a = [];
    for await (const _0x2acb35 of _0x520f76) {
      _0x579f1a.push(_0x2acb35);
    }
    return {
      buffer: Buffer.concat(_0x579f1a),
      ext: ".jpg",
      type: "imageMessage"
    };
  }
  return null;
};
module.exports = async _0x5d66f4 => {
  const {
    sock: _0x39abce,
    msg: _0x1e47cb,
    jid: _0x19799a,
    args: _0x387f08,
    reply: _0x5634a0,
    quoted: _0x1bb33a,
    prefix: _0x2f63ae
  } = _0x5d66f4;
  const _0x13b8b2 = config.botName || defaults.botName || "DIFASI BOT";
  let _0x3d414d = _0x387f08[0]?.trim();
  if (!_0x3d414d) {
    let _0x4c535e = await getMediaBuffer(_0x1e47cb.message);
    if (!_0x4c535e && _0x1bb33a?.message) {
      _0x4c535e = await getMediaBuffer(_0x1bb33a.message);
    }
    if (!_0x4c535e) {
      return _0x5634a0("🖼️ *AI Vision*\n\nUsage:\n" + _0x2f63ae + "analyze <image url>\n" + _0x2f63ae + "analyze (reply to an image)\n\n_Example: " + _0x2f63ae + "analyze https://i.imgur.com/..._");
    }
    if (_0x4c535e.type !== "imageMessage") {
      return _0x5634a0("❌ Only images are supported. Please reply to an image.");
    }
    const _0x4514a2 = Date.now();
    const _0x16a6f6 = path.join(tmpdir(), "vanguard_analyze_" + _0x4514a2 + ".jpg");
    try {
      fs.writeFileSync(_0x16a6f6, _0x4c535e.buffer);
      const _0x359135 = await UploadFileUgu(_0x16a6f6);
      _0x3d414d = typeof _0x359135 === "string" ? _0x359135 : _0x359135?.url || _0x359135?.url_full || "";
      if (!_0x3d414d) {
        throw new Error("Upload failed");
      }
    } finally {
      try {
        fs.unlinkSync(_0x16a6f6);
      } catch (_0x701941) {}
    }
  }
  if (!_0x3d414d) {
    return _0x5634a0("❌ Could not obtain image URL.");
  }
  const _0x498c57 = "What's in this image";
  const _0x1dcfcf = "https://apiskeith2-production-3020.up.railway.app/ai/vision?image=" + encodeURIComponent(_0x3d414d) + "&q=" + encodeURIComponent(_0x498c57);
  try {
    const {
      data: _0x172d10
    } = await axios.get(_0x1dcfcf, {
      timeout: 30000
    });
    if (!_0x172d10.status || !_0x172d10.result) {
      throw new Error("No result from vision API");
    }
    const _0x513c18 = "🖼️ *Image Analysis*\n\n" + _0x172d10.result + "\n\n> Vision Powered By *" + _0x13b8b2 + "*";
    await _0x5634a0(_0x513c18);
  } catch (_0x3b5831) {
    console.error("[analyze]", _0x3b5831);
    await _0x5634a0("❌ Failed to analyze the image. It might be too large or the service is unavailable.");
  }
};