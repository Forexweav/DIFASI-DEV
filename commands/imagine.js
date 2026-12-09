const axios = require("axios");
const fs = require("fs");
const path = require("path");
module.exports = async _0x56e79e => {
  const {
    sock: _0x690a87,
    jid: _0x3f11c3,
    msg: _0x1434d4,
    reply: _0xddaf6a,
    args: _0x38d298
  } = _0x56e79e;
  const _0x37cda2 = _0x38d298.join(" ").trim();
  if (!_0x37cda2) {
    return _0xddaf6a("❌ Please provide a prompt for the image.\n\nExample:\n.imagine a beautiful cyberpunk city at night");
  }
  await _0xddaf6a("🎨 Generating your image...\nPlease wait a moment.");
  try {
    const _0x295124 = enhancePrompt(_0x37cda2);
    const _0x5cae10 = Math.floor(Math.random() * 9999999);
    const _0x441596 = "https://image.pollinations.ai/prompt/" + encodeURIComponent(_0x295124) + "?seed=" + _0x5cae10 + "&width=1024&height=1024&nologo=true&enhance=true&model=flux";
    const _0x418994 = await axios.get(_0x441596, {
      responseType: "arraybuffer",
      timeout: 60000
    });
    const _0x5a1d62 = Buffer.from(_0x418994.data);
    await _0x690a87.sendMessage(_0x3f11c3, {
      image: _0x5a1d62,
      caption: "✅ Generated for: \"" + _0x37cda2 + "\""
    }, {
      quoted: _0x1434d4
    });
  } catch (_0x3ca3b9) {
    console.error("Imagine Error:", _0x3ca3b9.message);
    return _0xddaf6a("❌ Failed to generate image.\nPlease try again later.");
  }
};
function enhancePrompt(_0x2407af) {
  const _0x15ae8 = ["high quality", "detailed", "masterpiece", "best quality", "ultra realistic", "4k", "highly detailed", "sharp focus", "cinematic lighting", "professional photography"];
  const _0x1f473c = Math.floor(Math.random() * 2) + 3;
  const _0x2fc176 = _0x15ae8.sort(() => Math.random() - 0.5).slice(0, _0x1f473c);
  return _0x2407af + ", " + _0x2fc176.join(", ");
}