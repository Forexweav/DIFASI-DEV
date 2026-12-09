const axios = require("axios");
async function downloadImage(_0x23a98e) {
  const {
    data: _0x25d77f
  } = await axios.get(_0x23a98e, {
    responseType: "arraybuffer",
    timeout: 15000,
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Referer: "https://wall.alphacoders.com/",
      Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8"
    }
  });
  return Buffer.from(_0x25d77f);
}
function getHD(_0x55d73e) {
  if (!_0x55d73e) {
    return null;
  }
  return _0x55d73e.replace("thumb-440-", "thumb-1920-").replace("thumb-350-", "thumb-1920-").replace(".webp", ".jpg");
}
module.exports = async _0x7f3523 => {
  const {
    args: _0x7993a6,
    reply: _0x4616a4,
    react: _0x1e677b,
    sock: _0x40cee4,
    msg: _0x1e5398,
    jid: _0x1fccf1,
    prefix: _0xeb4d0b
  } = _0x7f3523;
  const _0x36ced0 = _0x7993a6.join(" ").trim();
  if (!_0x36ced0) {
    return _0x4616a4("❌ Usage: " + _0xeb4d0b + "image <search query>\nExample: " + _0xeb4d0b + "image Ronaldo");
  }
  await _0x1e677b("🔍");
  try {
    const _0x2a12ce = await axios.get("https://eliteprotech-apis.zone.id/image/image", {
      params: {
        q: _0x36ced0
      },
      timeout: 15000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    const _0x56f3a8 = _0x2a12ce.data?.result;
    if (!_0x2a12ce.data?.success || !_0x56f3a8?.length) {
      await _0x1e677b("❌");
      return _0x4616a4("❌ No images found for: " + _0x36ced0);
    }
    await _0x1e677b("✅");
    let _0x1458db = 0;
    for (const _0x3f4696 of _0x56f3a8.slice(0, 5)) {
      const _0x134dec = getHD(_0x3f4696.thumbnail) || _0x3f4696.thumbnail;
      if (!_0x134dec) {
        continue;
      }
      try {
        const _0x2ea369 = await downloadImage(_0x134dec);
        await _0x40cee4.sendMessage(_0x1fccf1, {
          image: _0x2ea369,
          caption: _0x1458db === 0 ? "🔍 *" + _0x36ced0 + "*\n\n" + (_0x3f4696.title || "") : undefined
        }, {
          quoted: _0x1e5398
        });
        _0x1458db++;
        await new Promise(_0x25139b => setTimeout(_0x25139b, 800));
      } catch (_0x2588fb) {
        console.log("[IMAGE] Skip: " + _0x134dec + " - " + _0x2588fb.message);
        continue;
      }
    }
    if (_0x1458db === 0) {
      return _0x4616a4("❌ Found images but all failed to download");
    }
  } catch (_0x329d80) {
    await _0x1e677b("❌");
    await _0x4616a4("❌ Failed to fetch images: " + _0x329d80.message);
  }
};