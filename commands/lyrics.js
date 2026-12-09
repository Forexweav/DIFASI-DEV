const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x4fa590 => {
  const {
    sock: _0x47b27e,
    jid: _0x458040,
    msg: _0x3d1f08,
    args: _0x148e31,
    reply: _0x2a0f2a,
    prefix: _0x32aec1
  } = _0x4fa590;
  try {
    const _0x38cd59 = _0x148e31.join(" ").trim();
    if (!_0x38cd59) {
      return _0x2a0f2a("🎶 *Lyrics*\n\n" + ("Usage: " + _0x32aec1 + "lyrics <song name>\n\n") + ("Example: " + _0x32aec1 + "lyrics Yeah Chris Brown"));
    }
    const _0x4a713b = "https://api-faa.my.id/faa/lyrics?q=" + encodeURIComponent(_0x38cd59);
    let _0xacff75;
    try {
      const _0x4a316d = await axios.get(_0x4a713b, {
        timeout: 15000,
        validateStatus: _0x3fee60 => _0x3fee60 < 500
      });
      _0xacff75 = _0x4a316d.data;
    } catch (_0x4b5744) {
      console.error("[LYRICS ERROR]", _0x4b5744);
      return _0x2a0f2a("❌ Failed to fetch lyrics. Please try again later.");
    }
    if (!_0xacff75?.status || !_0xacff75?.result) {
      return _0x2a0f2a("❌ Lyrics not found. Try another song.");
    }
    const _0x13dbaa = _0xacff75.result;
    const _0x4ad150 = (_0x13dbaa.lyrics || "").replace(/&#39;/g, "'").replace(/&quot;/g, "\"").replace(/&amp;/g, "&").trim();
    const _0x4dd8fd = config.botName || defaults.botName || "DIFASI BOT";
    let _0x3e570e = "🎙️ *" + _0x4dd8fd + " Lyrics*\n\n" + ("🎵 *Title:* " + (_0x13dbaa.title || "Unknown") + "\n") + ("👤 *Artist:* " + (_0x13dbaa.artist || "Unknown") + "\n") + ("💿 *Album:* " + (_0x13dbaa.album || "N/A") + "\n") + ("🎼 *Genre:* " + (_0x13dbaa.genre || "N/A") + "\n") + ("📅 *Released:* " + ((_0x13dbaa.release_date || "").split("T")[0] || "N/A") + "\n\n") + ("📝 *Lyrics:*\n" + _0x4ad150);
    if (_0x3e570e.length > 4000) {
      _0x3e570e = _0x3e570e.slice(0, 3900) + "\n\n...truncated";
    }
    const _0x2f8258 = _0x13dbaa.cover?.hd || _0x13dbaa.cover?.large || _0x13dbaa.cover?.medium || _0x13dbaa.cover?.small;
    if (_0x2f8258) {
      await _0x47b27e.sendMessage(_0x458040, {
        image: {
          url: _0x2f8258
        },
        caption: _0x3e570e
      }, {
        quoted: _0x3d1f08
      });
    } else {
      await _0x47b27e.sendMessage(_0x458040, {
        text: _0x3e570e
      }, {
        quoted: _0x3d1f08
      });
    }
  } catch (_0x2ec3c9) {
    console.error("[LYRICS ERROR]", _0x2ec3c9);
    await _0x2a0f2a("❌ Failed to fetch lyrics.");
  }
};