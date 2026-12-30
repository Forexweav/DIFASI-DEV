const axios = require("axios");
const { assertSafeDownloadUrl } = require("../lib/safeDownloadUrl");
const config = require("../config");
const defaults = require("../defaults");
const TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i;
const API_TIMEOUT = 20000;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*"
};
const PROVIDERS = [{
  name: "EliteProTech",
  async getInfo(_0xf1fa33, _0x2a3b01) {
    const {
      data: _0x1ff654
    } = await axios.get("https://eliteprotech-apis.zone.id/download/tiktok?url=" + encodeURIComponent(_0xf1fa33), {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x2a3b01
    });
    if (_0x1ff654 && _0x1ff654.success && _0x1ff654.video) {
      return {
        videoUrl: _0x1ff654.video,
        title: _0x1ff654.title || "TikTok Video",
        author: _0x1ff654.author?.nickname || _0x1ff654.author?.username || "Unknown",
        cover: _0x1ff654.cover,
        region: _0x1ff654.region || "Unknown",
        duration: _0x1ff654.duration ? _0x1ff654.duration + "s" : "Unknown",
        music: "Original Sound",
        stats: {
          views: _0x1ff654.stats?.play || "0",
          likes: _0x1ff654.stats?.like || "0",
          comments: _0x1ff654.stats?.comment || "0",
          shares: _0x1ff654.stats?.share || "0"
        }
      };
    }
    throw new Error("EliteProTech failed");
  }
}, {
  name: "NexRay",
  async getInfo(_0x42a7d0, _0x2c2694) {
    const {
      data: _0x15a792
    } = await axios.get("https://api.nexray.eu.cc/downloader/tiktok?url=" + encodeURIComponent(_0x42a7d0), {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x2c2694
    });
    if (_0x15a792 && _0x15a792.status === true && _0x15a792.result && _0x15a792.result.data) {
      return {
        videoUrl: _0x15a792.result.data,
        title: _0x15a792.result.title || "TikTok Video",
        author: _0x15a792.result.author?.nickname || _0x15a792.result.author?.fullname || "Unknown",
        cover: _0x15a792.result.cover,
        region: _0x15a792.result.region || "Unknown",
        duration: _0x15a792.result.duration || "Unknown",
        music: _0x15a792.result.music_info?.title || "Original Sound",
        stats: {
          views: _0x15a792.result.stats?.views || "0",
          likes: _0x15a792.result.stats?.likes || "0",
          comments: _0x15a792.result.stats?.comment || "0",
          shares: _0x15a792.result.stats?.share || "0"
        }
      };
    }
    throw new Error("NexRay failed");
  }
}];
function raceFirstSuccess(_0x35cd7e) {
  return new Promise((_0x45a346, _0x2bad96) => {
    let _0x467142 = false;
    let _0xce70af = 0;
    _0x35cd7e.forEach(_0x11f739 => {
      Promise.resolve(_0x11f739).then(_0x5b323c => {
        if (!_0x467142) {
          _0x467142 = true;
          _0x45a346(_0x5b323c);
        }
      }).catch(() => {
        _0xce70af++;
        if (!_0x467142 && _0xce70af === _0x35cd7e.length) {
          _0x2bad96(new Error("ALL_FAILED"));
        }
      });
    });
  });
}
async function raceProviders(_0x46bc39) {
  const _0x41f13a = PROVIDERS.map(() => new AbortController());
  const _0x5b94ec = PROVIDERS.map((_0x59d7a6, _0x2a496f) => _0x59d7a6.getInfo(_0x46bc39, _0x41f13a[_0x2a496f].signal).then(_0x169536 => ({
    info: _0x169536,
    index: _0x2a496f
  })));
  try {
    const _0x3566df = await raceFirstSuccess(_0x5b94ec);
    _0x41f13a.forEach((_0x10a806, _0x5de236) => {
      if (_0x5de236 !== _0x3566df.index) {
        _0x10a806.abort();
      }
    });
    return _0x3566df.info;
  } catch (_0x22d2d9) {
    throw new Error("All TikTok APIs failed.");
  }
}
module.exports = async _0x5cd55d => {
  const {
    sock: _0x167601,
    msg: _0x2fafe9,
    jid: _0x521058,
    args: _0x44657c,
    reply: _0x2608e9,
    command: _0xb84a7b,
    prefix: _0x4558f2
  } = _0x5cd55d;
  const _0x334289 = _0x4558f2 === "none" || _0x4558f2 === "" ? "" : _0x4558f2;
  const _0x57b2db = _0x44657c.join(" ").trim();
  if (!_0x57b2db) {
    return _0x2608e9("🎵 *TikTok Downloader*\n\nUsage: `" + _0x334289 + _0xb84a7b + " <tiktok_url>`\nExample:\n`" + _0x334289 + _0xb84a7b + " https://vt.tiktok.com/ZSVdvDuGn/`");
  }
  if (!TIKTOK_REGEX.test(_0x57b2db)) {
    return _0x2608e9("❌ That doesn't look like a valid TikTok URL.");
  }
  const _0x362b5f = config.botName || defaults.botName || "DIFASI BOT";
  try {
    const _0x122d8d = await raceProviders(_0x57b2db);
    _0x122d8d.videoUrl = assertSafeDownloadUrl(_0x122d8d.videoUrl);
    const _0x251d13 = "🎵 *TikTok Video*\n\n👤 *Nickname:* " + _0x122d8d.author + "\n🌍 *Region:* " + _0x122d8d.region + "\n⏱️ *Duration:* " + _0x122d8d.duration + "\n\n❤️ *Likes:* " + _0x122d8d.stats.likes + "\n💬 *Comments:* " + _0x122d8d.stats.comments + "\n🔁 *Shares:* " + _0x122d8d.stats.shares + "\n👀 *Views:* " + _0x122d8d.stats.views + "\n\n🎧 *Sound:* " + _0x122d8d.music + "\n\n📝 *Caption:*\n" + _0x122d8d.title + "\n\n> _Powered by " + _0x362b5f + "_ 🔥";
    await _0x167601.sendMessage(_0x521058, {
      video: {
        url: _0x122d8d.videoUrl
      },
      mimetype: "video/mp4",
      caption: _0x251d13
    }, {
      quoted: _0x2fafe9
    });
  } catch (_0x2d859f) {
    console.error("[TIKTOK ERROR]", _0x2d859f.message);
    await _0x2608e9("❌ Failed to download TikTok video. All APIs are currently down.");
  }
};