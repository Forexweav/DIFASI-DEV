'use strict';

const axios = require("axios");
const yts = require("yt-search");
const config = require("../config");
const defaults = require("../defaults");
const API_TIMEOUT = 20000;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*"
};
const getYtId = _0x3f0ef2 => (_0x3f0ef2.match(/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1];
const PROVIDERS = [{
  name: "NexRay",
  async getInfo(_0x443764, _0x543196) {
    const _0x22eeba = "https://api.nexray.eu.cc/downloader/ytmp3?url=" + encodeURIComponent(_0x443764);
    const {
      data: _0x175c7e
    } = await axios.get(_0x22eeba, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x543196
    });
    const _0x3938af = _0x175c7e && _0x175c7e.result;
    if (_0x175c7e && _0x175c7e.status === true && _0x3938af && _0x3938af.url) {
      return {
        url: _0x3938af.url.trim(),
        title: _0x3938af.title,
        duration: _0x3938af.duration,
        thumbnail: undefined
      };
    }
    throw new Error("fail");
  }
}, {
  name: "PrinceTech",
  async getInfo(_0xb4e4a4, _0x42e86c) {
    const _0x42ddf5 = "https://api.princetechn.com/api/download/ytmp3?apikey=prince&url=" + encodeURIComponent(_0xb4e4a4);
    const {
      data: _0x26dbbf
    } = await axios.get(_0x42ddf5, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x42e86c
    });
    const _0x2cc276 = _0x26dbbf && _0x26dbbf.result;
    if (_0x26dbbf && _0x26dbbf.success && _0x2cc276 && _0x2cc276.downloadUrl) {
      return {
        url: _0x2cc276.downloadUrl.trim(),
        title: _0x2cc276.title,
        duration: _0x2cc276.duration,
        thumbnail: _0x2cc276.thumbnail
      };
    }
    throw new Error("fail");
  }
}, {
  name: "WolfVarex",
  async getInfo(_0x2ab5bf, _0x2f5c77) {
    const _0x3333e4 = "https://apix.wolvarex.com/api/music/ytmp3-download?url=" + encodeURIComponent(_0x2ab5bf) + "&provider=ytmp3&key=wxa_f_2a17b79830";
    const {
      data: _0x30c860
    } = await axios.get(_0x3333e4, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x2f5c77
    });
    const _0x194533 = _0x30c860 && (_0x30c860.directURL || _0x30c860.downloadURL);
    if (_0x30c860 && _0x30c860.success && _0x194533) {
      return {
        url: _0x194533.trim(),
        title: _0x30c860.title,
        duration: undefined,
        thumbnail: undefined
      };
    }
    throw new Error("fail");
  }
}, {
  name: "EliteProTech",
  async getInfo(_0x5b5e3a, _0x3825fe) {
    const _0x29ddd4 = "https://eliteprotech-apis.zone.id/download/ytmp3?url=" + encodeURIComponent(_0x5b5e3a);
    const {
      data: _0x5d6b5b
    } = await axios.get(_0x29ddd4, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x3825fe
    });
    const _0x585b79 = _0x5d6b5b && _0x5d6b5b.download;
    if (_0x5d6b5b && _0x5d6b5b.status === true && _0x585b79 && _0x585b79.downloadUrl) {
      return {
        url: _0x585b79.downloadUrl.trim(),
        title: _0x585b79.title,
        duration: _0x585b79.duration,
        thumbnail: _0x585b79.thumbnail
      };
    }
    throw new Error("fail");
  }
}];
function raceFirstSuccess(_0x1088e3) {
  return new Promise((_0x307ef0, _0x2cecda) => {
    let _0x36ba5f = false;
    let _0x7c996d = 0;
    _0x1088e3.forEach(_0x5b3a02 => {
      Promise.resolve(_0x5b3a02).then(_0x20dd8c => {
        if (_0x36ba5f) {
          return;
        }
        _0x36ba5f = true;
        _0x307ef0(_0x20dd8c);
      }).catch(() => {
        _0x7c996d++;
        if (!_0x36ba5f && _0x7c996d === _0x1088e3.length) {
          _0x2cecda(new Error("ALL_FAILED"));
        }
      });
    });
  });
}
async function raceProviders(_0x3fb989) {
  const _0x3ffba5 = PROVIDERS.map(() => new AbortController());
  const _0x236fe7 = PROVIDERS.map((_0x13bd7a, _0x1325ab) => _0x13bd7a.getInfo(_0x3fb989, _0x3ffba5[_0x1325ab].signal).then(_0x414183 => ({
    info: _0x414183,
    provider: _0x13bd7a.name,
    index: _0x1325ab
  })));
  try {
    const _0x18fd4a = await raceFirstSuccess(_0x236fe7);
    _0x3ffba5.forEach((_0x335a0c, _0x1f6293) => {
      if (_0x1f6293 !== _0x18fd4a.index) {
        _0x335a0c.abort();
      }
    });
    return _0x18fd4a;
  } catch (_0x57aea6) {
    throw new Error("All music APIs failed.");
  }
}
module.exports = async _0x4a9fc1 => {
  const {
    sock: _0x4949fd,
    msg: _0x597251,
    jid: _0x132109,
    args: _0x46253c,
    reply: _0xbca231,
    prefix: _0x1ced5e,
    command: _0x419ada
  } = _0x4a9fc1;
  const _0x1a6c85 = _0x1ced5e === "none" || _0x1ced5e === "" || _0x1ced5e == null ? "" : _0x1ced5e;
  const _0x566c22 = "" + _0x1a6c85 + _0x419ada;
  const _0x138b7d = _0x46253c.join(" ").trim();
  if (!_0x138b7d) {
    return _0xbca231("🎵 *Usage:* `" + _0x566c22 + " <song name or link>`\n_Search or provide a YouTube link_");
  }
  const _0x1ed34b = config.botName || defaults.botName || "DIFASI BOT";
  const _0x596823 = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(_0x138b7d);
  let _0x371f75;
  let _0x4b5caf = "";
  let _0x152718 = "";
  let _0x48b258 = "";
  try {
    if (_0x596823) {
      _0x371f75 = _0x138b7d;
      const _0x5c41d3 = getYtId(_0x371f75);
      if (_0x5c41d3) {
        _0x152718 = "https://i.ytimg.com/vi/" + _0x5c41d3 + "/sddefault.jpg";
      }
    } else {
      const _0x193945 = await yts(_0x138b7d);
      if (!_0x193945 || !_0x193945.videos.length) {
        return _0xbca231("❌ No results found on YouTube.");
      }
      const _0x3381f7 = _0x193945.videos[0];
      _0x371f75 = _0x3381f7.url;
      _0x4b5caf = _0x3381f7.title;
      _0x152718 = _0x3381f7.thumbnail;
      _0x48b258 = _0x3381f7.author.name;
    }
  } catch (_0x4f55cd) {
    return _0xbca231("❌ Failed to search YouTube. Please try again later.");
  }
  try {
    if (_0x152718) {
      await _0x4949fd.sendMessage(_0x132109, {
        image: {
          url: _0x152718
        },
        caption: "🎵 *" + (_0x4b5caf || _0x138b7d) + "*\n⏳ _Please wait, fetching audio..._"
      }, {
        quoted: _0x597251
      });
    } else {
      await _0xbca231("🎵 *" + _0x138b7d + "*\n⏳ _Please wait, fetching audio..._");
    }
  } catch (_0x1ad956) {
    await _0xbca231("⏳ _Please wait..._");
  }
  let _0x52bb6d;
  let _0x2656a0;
  try {
    const _0x29051b = await raceProviders(_0x371f75);
    if (_0x29051b.info.title) {
      _0x2656a0 = _0x29051b.info.title;
    }
    if (_0x29051b.info.thumbnail && !_0x152718) {
      _0x152718 = _0x29051b.info.thumbnail;
    }
    const _0x45408 = await axios.get(_0x29051b.info.url, {
      responseType: "arraybuffer",
      timeout: 30000,
      maxContentLength: 104857600,
      headers: {
        "User-Agent": HEADERS["User-Agent"]
      }
    });
    _0x52bb6d = Buffer.from(_0x45408.data);
    if (!_0x52bb6d || _0x52bb6d.length === 0) {
      throw new Error("Empty buffer");
    }
  } catch (_0x3ee359) {
    console.error("[MUSIC] Download failed:", _0x3ee359.message);
    return _0xbca231("❌ Download failed: All audio sources are currently down. Please try again later.");
  }
  const _0x59f706 = _0x2656a0 || _0x4b5caf || _0x138b7d;
  const _0x4fa99f = _0x59f706.replace(/[^\w\s-]/g, "").trim();
  const _0x120ba9 = "🎵 *" + _0x59f706 + "*" + (_0x48b258 ? "\n👤 *Artist:* " + _0x48b258 : "") + "\n\n> _Powered by " + _0x1ed34b + "_ 🔥";
  try {
    await _0x4949fd.sendMessage(_0x132109, {
      audio: _0x52bb6d,
      mimetype: "audio/mpeg",
      fileName: _0x4fa99f + ".mp3",
      ptt: false
    }, {
      quoted: _0x597251
    });
  } catch (_0x17eb4a) {
    console.error("[MUSIC] Audio send failed:", _0x17eb4a.message);
  }
  try {
    await _0x4949fd.sendMessage(_0x132109, {
      document: _0x52bb6d,
      mimetype: "audio/mpeg",
      fileName: _0x4fa99f + ".mp3",
      caption: _0x120ba9
    }, {
      quoted: _0x597251
    });
  } catch (_0x40fbf3) {
    console.error("[MUSIC] Document send failed:", _0x40fbf3.message);
  }
};