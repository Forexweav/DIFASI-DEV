const axios = require("axios");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  uploadImage
} = require("../lib/uploadImage");
async function getImageUrl(_0x13e286, _0x316e39) {
  const _0x223a0e = _0x316e39.message?.extendedTextMessage?.contextInfo?.quotedMessage;
  if (_0x223a0e?.imageMessage) {
    const _0x591b35 = await downloadContentFromMessage(_0x223a0e.imageMessage, "image");
    const _0x7f80da = [];
    for await (const _0xb8c73d of _0x591b35) {
      _0x7f80da.push(_0xb8c73d);
    }
    const _0xc73556 = Buffer.concat(_0x7f80da);
    return await uploadImage(_0xc73556);
  }
  if (_0x316e39.message?.imageMessage) {
    const _0x2eb07f = await downloadContentFromMessage(_0x316e39.message.imageMessage, "image");
    const _0x467a68 = [];
    for await (const _0x377af4 of _0x2eb07f) {
      _0x467a68.push(_0x377af4);
    }
    const _0x17ee2b = Buffer.concat(_0x467a68);
    return await uploadImage(_0x17ee2b);
  }
  return null;
}
module.exports = async _0x36febd => {
  const {
    sock: _0x57cd80,
    jid: _0x1495e5,
    msg: _0x2baa3b,
    reply: _0x4d6a3b,
    args: _0x10d72e
  } = _0x36febd;
  let _0x59967f = null;
  if (_0x10d72e.length > 0) {
    const _0x280004 = _0x10d72e.join(" ").trim();
    if (_0x280004.startsWith("http")) {
      _0x59967f = _0x280004;
    } else {
      return _0x4d6a3b("❌ Invalid URL!\n\nUsage: `.remini https://example.com/image.jpg`");
    }
  } else {
    await _0x4d6a3b("📸 Processing image...");
    _0x59967f = await getImageUrl(_0x57cd80, _0x2baa3b);
    if (!_0x59967f) {
      return _0x4d6a3b("📸 *Remini AI Enhancement*\n\nReply to an image or send one with `.remini`");
    }
  }
  await _0x4d6a3b("✨ Enhancing image with Remini AI...\nPlease wait.");
  try {
    const _0x21dd76 = "https://api.princetechn.com/api/tools/remini?apikey=prince_tech_api_azfsbshfb&url=" + encodeURIComponent(_0x59967f);
    const _0x153b84 = await axios.get(_0x21dd76, {
      timeout: 60000
    });
    if (!_0x153b84.data?.success || !_0x153b84.data?.result?.image_url) {
      throw new Error("API failed");
    }
    const _0x129158 = _0x153b84.data.result.image_url;
    const _0x5e1f13 = await axios.get(_0x129158, {
      responseType: "arraybuffer",
      timeout: 30000
    });
    await _0x57cd80.sendMessage(_0x1495e5, {
      image: _0x5e1f13.data,
      caption: "✨ *Image Enhanced Successfully!*\n\n𝗣𝗢𝗪𝗘𝗥𝗘𝗗 𝗕𝗬 𝗩𝗔𝗡𝗚𝗨𝗔𝗥𝗗 𝗠𝗗 🔥"
    }, {
      quoted: _0x2baa3b
    });
  } catch (_0x54e076) {
    console.error("Remini Error:", _0x54e076.message);
    await _0x4d6a3b("❌ Failed to enhance image. Please try again later.");
  }
};