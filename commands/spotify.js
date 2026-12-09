const axios = require("axios");
module.exports = async _0xcbb583 => {
  const {
    reply: _0xf94e5f,
    sock: _0x4bbb60,
    jid: _0x3fc02a,
    args: _0x2d71bb,
    msg: _0x34da1c,
    command: _0x4473ac,
    prefix: _0x3ef7d8
  } = _0xcbb583;
  const _0x1db38c = _0x2d71bb.join(" ").trim();
  if (!_0x1db38c) {
    return _0xf94e5f("🎵 SPOTIFY\n\nUsage: " + _0x3ef7d8 + _0x4473ac + " <song/artist>\nExample: " + _0x3ef7d8 + _0x4473ac + " con calma");
  }
  await _0xf94e5f("🔍 Searching Spotify...");
  let _0x1ce457;
  try {
    const {
      data: _0x399550
    } = await axios.get("https://okatsu-rolezapiiz.vercel.app/search/spotify?q=" + encodeURIComponent(_0x1db38c), {
      timeout: 20000,
      headers: {
        "user-agent": "Mozilla/5.0"
      }
    });
    if (!_0x399550?.status || !_0x399550?.result) {
      throw new Error("No result from API");
    }
    _0x1ce457 = _0x399550.result;
  } catch (_0x36af4f) {
    return _0xf94e5f("❌ Failed to search Spotify!\n" + (_0x36af4f.message || "Try again later"));
  }
  if (!_0x1ce457.audio) {
    return _0xf94e5f("❌ No downloadable audio found for: " + _0x1db38c);
  }
  const _0x44527c = _0x1ce457.title || _0x1ce457.name || "Unknown Title";
  const _0x2c631b = _0x1ce457.artist || "";
  const _0x3ebbcd = _0x1ce457.duration || "";
  const _0x3de8de = _0x1ce457.url || "";
  const _0x352d03 = "🎵 " + _0x44527c + "\n" + (_0x2c631b ? "🎤 " + _0x2c631b + "\n" : "") + (_0x3ebbcd ? "⏱️ " + _0x3ebbcd + "\n" : "") + (_0x3de8de ? "🔗 " + _0x3de8de + "\n" : "");
  try {
    if (_0x1ce457.thumbnails) {
      await _0x4bbb60.sendMessage(_0x3fc02a, {
        image: {
          url: _0x1ce457.thumbnails
        },
        caption: _0x352d03
      }, {
        quoted: _0x34da1c
      });
    } else {
      await _0xf94e5f(_0x352d03);
    }
  } catch (_0x5e37c6) {
    await _0xf94e5f(_0x352d03);
  }
  try {
    await _0x4bbb60.sendMessage(_0x3fc02a, {
      audio: {
        url: _0x1ce457.audio
      },
      mimetype: "audio/mpeg",
      fileName: _0x44527c.replace(/[\/:*?"<>|]/g, "") + ".mp3"
    }, {
      quoted: _0x34da1c
    });
  } catch (_0x487eac) {
    await _0xf94e5f("❌ Failed to send audio!\n" + _0x487eac.message);
  }
};