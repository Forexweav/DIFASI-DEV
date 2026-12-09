const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
const TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i;
module.exports = async _0x3687f0 => {
  const {
    sock: _0x3bcc45,
    msg: _0x31855b,
    jid: _0x209200,
    args: _0x34842f,
    reply: _0x58d6d8,
    command: _0x2bb772
  } = _0x3687f0;
  const _0x1b3d40 = _0x34842f.join(" ").trim();
  if (!_0x1b3d40) {
    await _0x3bcc45.sendMessage(_0x209200, {
      react: {
        text: "⬇️",
        key: _0x31855b.key
      }
    });
    return;
  }
  if (!TIKTOK_REGEX.test(_0x1b3d40)) {
    await _0x3bcc45.sendMessage(_0x209200, {
      react: {
        text: "⬇️",
        key: _0x31855b.key
      }
    });
    return;
  }
  await _0x3bcc45.sendMessage(_0x209200, {
    react: {
      text: "⬇️",
      key: _0x31855b.key
    }
  });
  const _0x306787 = config.botName || defaults.botName || "DIFASI BOT";
  try {
    const {
      data: _0x3a71df
    } = await axios.get("https://discardapi.onrender.com/api/dl/tiktok?apikey=guru&url=" + encodeURIComponent(_0x1b3d40), {
      timeout: 45000,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
      }
    });
    if (!_0x3a71df?.status || !_0x3a71df?.result) {
      throw new Error("Invalid API response");
    }
    const _0x307bee = _0x3a71df.result;
    const _0x3a04e8 = _0x307bee.data?.find(_0x4ed6b1 => _0x4ed6b1.type === "nowatermark_hd");
    const _0x5a1319 = _0x307bee.data?.find(_0x4763ce => _0x4763ce.type === "nowatermark");
    const _0x4fcc3a = _0x3a04e8?.url || _0x5a1319?.url;
    if (!_0x4fcc3a) {
      throw new Error("No downloadable video found");
    }
    const _0x13afe8 = "🎵 *" + _0x2bb772.toUpperCase() + "*\n\n👤 *User:* " + (_0x307bee.author?.nickname || "Unknown") + "\n🆔 *Username:* " + (_0x307bee.author?.fullname || "Unknown") + "\n🌍 *Region:* " + (_0x307bee.region || "Unknown") + "\n⏱️ *Duration:* " + (_0x307bee.duration || "Unknown") + "\n\n❤️ *Likes:* " + (_0x307bee.stats?.likes || "0") + "\n💬 *Comments:* " + (_0x307bee.stats?.comment || "0") + "\n🔁 *Shares:* " + (_0x307bee.stats?.share || "0") + "\n👀 *Views:* " + (_0x307bee.stats?.views || "0") + "\n\n🎧 *Sound:* " + (_0x307bee.music_info?.title || "Unknown") + "\n📅 *Posted:* " + (_0x307bee.taken_at || "Unknown") + "\n\n📝 *Caption:*\n" + (_0x307bee.title || "No caption") + "\n\n✨ *Quality:* " + (_0x3a04e8 ? "HD No Watermark" : "No Watermark") + "\n\n> _Powered by " + _0x306787 + "_ 🔥";
    await _0x3bcc45.sendMessage(_0x209200, {
      video: {
        url: _0x4fcc3a
      },
      mimetype: "video/mp4",
      caption: _0x13afe8
    }, {
      quoted: _0x31855b
    });
  } catch (_0x3e9265) {
    const _0x5f30da = _0x3e9265.code === "ECONNABORTED" ? "⏱️ Request timed out. Please try again later." : "❌ Failed to download TikTok video.\n_" + _0x3e9265.message + "_";
    await _0x58d6d8(_0x5f30da);
  }
};