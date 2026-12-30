const {
  igdl
} = require("ruhend-scraper");
const { assertSafeDownloadUrl } = require("../lib/safeDownloadUrl");
module.exports = async _0x1ca573 => {
  const {
    sock: _0x4e7309,
    jid: _0x36816b,
    msg: _0x425842,
    args: _0x2b60c3,
    reply: _0x31955f
  } = _0x1ca573;
  const _0x474944 = _0x2b60c3.join(" ").trim();
  if (!_0x474944) {
    return _0x31955f("❌ Please send an Instagram link!\nExample: .instagram https://instagram.com/reel/...");
  }
  const _0x4f37f9 = /https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/.+/i;
  let _0xinstagramInput;
  try { _0xinstagramInput = new URL(_0x474944); } catch { return _0x31955f("❌ Invalid Instagram link!"); }
  if (!_0x4f37f9.test(_0x474944) || _0xinstagramInput.protocol !== "https:" || !["instagram.com", "www.instagram.com", "instagr.am", "www.instagr.am"].includes(_0xinstagramInput.hostname.toLowerCase())) {
    return _0x31955f("❌ Invalid Instagram link!\nPlease send a valid post, reel, or story link.");
  }
  await _0x4e7309.sendMessage(_0x36816b, {
    react: {
      text: "🔄",
      key: _0x425842.key
    }
  });
  try {
    const _0x42dd8c = await igdl(_0x474944);
    if (!_0x42dd8c || !_0x42dd8c.data || _0x42dd8c.data.length === 0) {
      await _0x4e7309.sendMessage(_0x36816b, {
        react: {
          text: "❌",
          key: _0x425842.key
        }
      });
      return _0x31955f("❌ No media found! The post might be private or deleted.");
    }
    const _0x7a28a7 = new Set();
    const _0x73efc2 = _0x42dd8c.data.filter(_0x1c26bd => {
      if (!_0x1c26bd.url || _0x7a28a7.has(_0x1c26bd.url)) {
        return false;
      }
      _0x7a28a7.add(_0x1c26bd.url);
      return true;
    });
    if (_0x73efc2.length === 0) {
      await _0x4e7309.sendMessage(_0x36816b, {
        react: {
          text: "❌",
          key: _0x425842.key
        }
      });
      return _0x31955f("❌ Could not extract any media from this link.");
    }
    for (let _0x3fe591 = 0; _0x3fe591 < _0x73efc2.length; _0x3fe591++) {
      const _0x1d2499 = _0x73efc2[_0x3fe591];
      try { _0x1d2499.url = assertSafeDownloadUrl(_0x1d2499.url); } catch { console.warn("[Instagram] Rejected unsafe media URL"); continue; }
      try { _0x1d2499.url = assertSafeDownloadUrl(_0x1d2499.url); } catch { console.warn("[Instagram] Rejected unsafe media URL"); continue; }
      const _0x1e9a67 = /\.(mp4|mov|webm|avi|mkv)$/i.test(_0x1d2499.url) || _0x1d2499.type === "video" || _0x474944.includes("/reel/") || _0x474944.includes("/tv/");
      try {
        if (_0x1e9a67) {
          await _0x4e7309.sendMessage(_0x36816b, {
            video: {
              url: _0x1d2499.url
            },
            mimetype: "video/mp4",
            caption: "_POWERED BY DIFASI BOT_"
          }, {
            quoted: _0x425842
          });
        } else {
          await _0x4e7309.sendMessage(_0x36816b, {
            image: {
              url: _0x1d2499.url
            },
            caption: "_POWERED BY DIFASI BOT_"
          }, {
            quoted: _0x425842
          });
        }
      } catch (_0x2a0a68) {
        console.error("Failed to send media:", _0x2a0a68);
      }
      if (_0x3fe591 < _0x73efc2.length - 1) {
        await new Promise(_0x11347a => setTimeout(_0x11347a, 1200));
      }
    }
    await _0x4e7309.sendMessage(_0x36816b, {
      react: {
        text: "✅",
        key: _0x425842.key
      }
    });
  } catch (_0x277205) {
    console.error("Instagram command error:", _0x277205);
    await _0x4e7309.sendMessage(_0x36816b, {
      react: {
        text: "❌",
        key: _0x425842.key
      }
    });
    await _0x31955f("❌ Failed to download from Instagram. Please try again later.");
  }
};