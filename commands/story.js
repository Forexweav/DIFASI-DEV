const axios = require("axios");
const AI_APIS = [_0xe5dd20 => "https://mistral.stacktoy.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0xe5dd20), _0x52f058 => "https://llama.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x52f058), _0x2cddd2 => "https://mistral.gtech-apiz.workers.dev/?apikey=Suhail&text=" + encodeURIComponent(_0x2cddd2)];
const askAI = async _0x27dd82 => {
  for (const _0x4a88a1 of AI_APIS) {
    try {
      const {
        data: _0x3fe7ec
      } = await axios.get(_0x4a88a1(_0x27dd82), {
        timeout: 15000
      });
      const _0x5c03c4 = _0x3fe7ec?.data?.response || _0x3fe7ec?.response;
      if (_0x5c03c4 && typeof _0x5c03c4 === "string" && _0x5c03c4.trim()) {
        return _0x5c03c4.trim();
      }
    } catch (_0x46a7b7) {
      continue;
    }
  }
  throw new Error("All AI APIs failed");
};
module.exports = async _0xad7a11 => {
  const {
    sock: _0x2cef34,
    jid: _0x6e00f3,
    msg: _0x2a6f5e,
    reply: _0x5ecc51,
    args: _0x4770ed
  } = _0xad7a11;
  const _0x23ad31 = _0x4770ed.join(" ").trim();
  await _0x5ecc51("⏳ Writing ...");
  const _0x22b586 = !_0x23ad31 ? "Write a short, fun, and engaging original story. Make it interesting and creative." : "Write a short, fun, and engaging story about: " + _0x23ad31;
  try {
    const _0x73d095 = await askAI(_0x22b586);
    await _0x2cef34.sendMessage(_0x6e00f3, {
      text: "📖 *Story Time* 📖\n\n" + _0x73d095 + "\n\n> Powered By DIFASI BOT"
    }, {
      quoted: _0x2a6f5e
    });
  } catch (_0x281926) {
    console.error("Story Error:", _0x281926.message);
    await _0x5ecc51("❌ Failed to generate story. Please try again later.");
  }
};