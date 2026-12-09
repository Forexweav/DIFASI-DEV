const {
  igdl
} = require("ruhend-scraper");
module.exports = async _0x5e9c30 => {
  const {
    sock: _0x221618,
    jid: _0x2bc4e9,
    msg: _0x5cd24c,
    args: _0x11f127,
    reply: _0x1968de
  } = _0x5e9c30;
  const _0x567447 = _0x11f127.join(" ").trim();
  if (!_0x567447) {
    return _0x1968de("❌ Please send an Instagram link!\nExample: .instagram https://instagram.com/reel/...");
  }
  const _0x5ee9aa = /https?:\/\/(?:www\.)?(?:instagram\.com|instagr\.am)\/.+/i;
  if (!_0x5ee9aa.test(_0x567447)) {
    return _0x1968de("❌ Invalid Instagram link!\nPlease send a valid post, reel, or story link.");
  }
  await _0x221618.sendMessage(_0x2bc4e9, {
    react: {
      text: "🔄",
      key: _0x5cd24c.key
    }
  });
  try {
    const _0x346f04 = await igdl(_0x567447);
    if (!_0x346f04 || !_0x346f04.data || _0x346f04.data.length === 0) {
      await _0x221618.sendMessage(_0x2bc4e9, {
        react: {
          text: "❌",
          key: _0x5cd24c.key
        }
      });
      return _0x1968de("❌ No media found! The post might be private or deleted.");
    }
    const _0x555c7b = new Set();
    const _0x1ba7af = _0x346f04.data.filter(_0x477e21 => {
      if (!_0x477e21.url || _0x555c7b.has(_0x477e21.url)) {
        return false;
      }
      _0x555c7b.add(_0x477e21.url);
      return true;
    });
    if (_0x1ba7af.length === 0) {
      await _0x221618.sendMessage(_0x2bc4e9, {
        react: {
          text: "❌",
          key: _0x5cd24c.key
        }
      });
      return _0x1968de("❌ Could not extract any media from this link.");
    }
    for (let _0x56fe0b = 0; _0x56fe0b < _0x1ba7af.length; _0x56fe0b++) {
      const _0x556a1f = _0x1ba7af[_0x56fe0b];
      const _0x8e9c1e = /\.(mp4|mov|webm|avi|mkv)$/i.test(_0x556a1f.url) || _0x556a1f.type === "video" || _0x567447.includes("/reel/") || _0x567447.includes("/tv/");
      try {
        if (_0x8e9c1e) {
          await _0x221618.sendMessage(_0x2bc4e9, {
            video: {
              url: _0x556a1f.url
            },
            mimetype: "video/mp4",
            caption: "_POWERED BY DIFASI BOT_"
          }, {
            quoted: _0x5cd24c
          });
        } else {
          await _0x221618.sendMessage(_0x2bc4e9, {
            image: {
              url: _0x556a1f.url
            },
            caption: "_POWERED BY DIFASI BOT_"
          }, {
            quoted: _0x5cd24c
          });
        }
      } catch (_0x565693) {
        console.error("Failed to send media:", _0x565693);
      }
      if (_0x56fe0b < _0x1ba7af.length - 1) {
        await new Promise(_0x1997a5 => setTimeout(_0x1997a5, 1200));
      }
    }
    await _0x221618.sendMessage(_0x2bc4e9, {
      react: {
        text: "✅",
        key: _0x5cd24c.key
      }
    });
  } catch (_0x5572fa) {
    console.error("Instagram command error:", _0x5572fa);
    await _0x221618.sendMessage(_0x2bc4e9, {
      react: {
        text: "❌",
        key: _0x5cd24c.key
      }
    });
    await _0x1968de("❌ Failed to download from Instagram. Please try again later.");
  }
};