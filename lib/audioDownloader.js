'use strict';

const axios = require("axios");
const { assertSafeDownloadUrl } = require("./safeDownloadUrl");
let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
const config = require("../config");
const defaults = require("../defaults");
const {
  toAudio
} = require("./convert");
const API_TIMEOUT = 30000;
const DOWNLOAD_TIMEOUT = 60000;
const SEARCH_TIMEOUT = 15000;
const SUCCESS_COOLDOWN = 2000;
const POLL_INTERVAL = 300;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "audio/*,video/*,application/octet-stream,*/*"
};
const sleep = _0x30cf1b => new Promise(_0x125d18 => setTimeout(_0x125d18, _0x30cf1b));
function looksLikeAudio(_0x23db09) {
  if (!_0x23db09 || _0x23db09.length < 4) {
    return false;
  }
  const _0x1be2eb = _0x23db09.slice(0, 12).toString("ascii");
  const _0x4e61ff = _0x23db09;
  if (_0x1be2eb.startsWith("ID3")) {
    return true;
  }
  if (_0x4e61ff[0] === 255 && (_0x4e61ff[1] & 224) === 224) {
    return true;
  }
  if (_0x1be2eb.includes("ftyp")) {
    return true;
  }
  if (_0x1be2eb.startsWith("OggS")) {
    return true;
  }
  if (_0x4e61ff[0] === 26 && _0x4e61ff[1] === 69 && _0x4e61ff[2] === 223 && _0x4e61ff[3] === 163) {
    return true;
  }
  if (_0x1be2eb.startsWith("fLaC")) {
    return true;
  }
  if (_0x1be2eb.startsWith("RIFF") && _0x1be2eb.includes("WAVE")) {
    return true;
  }
  return false;
}
const PROVIDERS = [{
  name: "wolf_net",
  async getInfo(_0x3f3742, _0x55ec26) {
    const _0x5e3df7 = "https://apix.wolvarex.com/api/music/ytmp3-net-download?url=" + encodeURIComponent(_0x3f3742) + "&provider=ytmp3&key=wxa_f_2a17b79830";
    const _0xf01eac = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x55ec26) {
      _0xf01eac.signal = _0x55ec26;
    }
    const {
      data: _0x4866d7
    } = await axios.get(_0x5e3df7, _0xf01eac);
    if (_0x4866d7 && _0x4866d7.success && _0x4866d7.downloadURL) {
      return {
        downloadUrl: _0x4866d7.downloadURL,
        title: _0x4866d7.title || undefined,
        duration: _0x4866d7.duration || undefined
      };
    }
    throw new Error("no-audio");
  }
}, {
  name: "nexray",
  async getInfo(_0x17eee3, _0x3f8463) {
    const _0x2ac3e6 = "https://api.nexray.eu.cc/downloader/ytmp3?url=" + encodeURIComponent(_0x17eee3);
    const _0x4287ef = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x3f8463) {
      _0x4287ef.signal = _0x3f8463;
    }
    const {
      data: _0x1c95da
    } = await axios.get(_0x2ac3e6, _0x4287ef);
    const _0x438a10 = _0x1c95da && _0x1c95da.result;
    if (_0x1c95da && _0x1c95da.status === true && _0x438a10 && _0x438a10.url) {
      return {
        downloadUrl: _0x438a10.url,
        title: _0x438a10.title || undefined,
        duration: _0x438a10.duration || undefined
      };
    }
    throw new Error("no-audio");
  }
}, {
  name: "faa",
  async getInfo(_0x5a1d76, _0x53cd25) {
    const _0x296b4c = "https://api-faa.my.id/faa/ytmp3?url=" + encodeURIComponent(_0x5a1d76);
    const _0x47b8de = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x53cd25) {
      _0x47b8de.signal = _0x53cd25;
    }
    const {
      data: _0x302335
    } = await axios.get(_0x296b4c, _0x47b8de);
    const _0x31420c = _0x302335 && _0x302335.result;
    if (_0x302335 && _0x302335.status && _0x31420c && _0x31420c.mp3) {
      return {
        downloadUrl: _0x31420c.mp3,
        title: _0x31420c.title || undefined,
        duration: _0x31420c.duration || undefined
      };
    }
    throw new Error("no-audio");
  }
}, {
  name: "princetech",
  async getInfo(_0x497c71, _0x2a688d) {
    const _0x32465c = "https://api.princetechn.com/api/download/ytmp3?apikey=prince&url=" + encodeURIComponent(_0x497c71);
    const _0x287a30 = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x2a688d) {
      _0x287a30.signal = _0x2a688d;
    }
    const {
      data: _0x148a60
    } = await axios.get(_0x32465c, _0x287a30);
    const _0x2c546b = _0x148a60 && _0x148a60.result;
    if (_0x148a60 && _0x148a60.success && _0x2c546b && _0x2c546b.downloadUrl) {
      return {
        downloadUrl: _0x2c546b.downloadUrl,
        title: _0x2c546b.title || undefined,
        duration: _0x2c546b.duration || undefined
      };
    }
    throw new Error("no-audio");
  }
}, {
  name: "wolvarex",
  async getInfo(_0x56084c, _0x21353a) {
    const _0x8165aa = "https://apix.wolvarex.com/api/music/ytmp3-download?url=" + encodeURIComponent(_0x56084c) + "&provider=ytmp3&key=wxa_f_2a17b79830";
    const _0x3c0294 = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x21353a) {
      _0x3c0294.signal = _0x21353a;
    }
    const {
      data: _0x4c327c
    } = await axios.get(_0x8165aa, _0x3c0294);
    const _0x1e99d3 = _0x4c327c && (_0x4c327c.directURL || _0x4c327c.downloadURL);
    if (_0x4c327c && _0x4c327c.success && _0x1e99d3) {
      return {
        downloadUrl: _0x1e99d3,
        title: _0x4c327c.title || undefined
      };
    }
    throw new Error("no-audio");
  }
}, {
  name: "eliteprotech",
  async getInfo(_0x105aa8, _0x2a5fd2) {
    const _0x43b771 = "https://eliteprotech-apis.zone.id/download/ytmp3?url=" + encodeURIComponent(_0x105aa8);
    const _0x3eac20 = {
      timeout: API_TIMEOUT,
      headers: HEADERS
    };
    if (_0x2a5fd2) {
      _0x3eac20.signal = _0x2a5fd2;
    }
    const {
      data: _0x35343e
    } = await axios.get(_0x43b771, _0x3eac20);
    const _0x52d940 = _0x35343e && _0x35343e.download;
    if (_0x35343e && _0x35343e.status === true && _0x52d940 && _0x52d940.downloadUrl) {
      return {
        downloadUrl: _0x52d940.downloadUrl,
        title: _0x52d940.title || undefined,
        duration: _0x52d940.duration || undefined
      };
    }
    throw new Error("no-audio");
  }
}];
async function downloadBuffer(_0x297b94) {
  const _0x5a0611 = await axios.get(assertSafeDownloadUrl(_0x297b94), {
    responseType: "arraybuffer",
    timeout: DOWNLOAD_TIMEOUT,
    maxContentLength: 104857600,
    maxBodyLength: 104857600,
    maxRedirects: 5,
    beforeRedirect: options => assertSafeDownloadUrl(options.href || (options.protocol + "//" + options.hostname + options.path)),
    headers: HEADERS,
    validateStatus: _0x449b2b => _0x449b2b >= 200 && _0x449b2b < 400
  });
  const _0x4aaa85 = String(_0x5a0611.headers["content-type"] || "").toLowerCase();
  const _0xd082a5 = Buffer.from(_0x5a0611.data);
  if (_0x4aaa85.includes("text/html") || _0x4aaa85.includes("application/json")) {
    throw new Error("Provider returned " + _0x4aaa85);
  }
  if (_0xd082a5.length < 10000) {
    throw new Error("Buffer too small (" + _0xd082a5.length + " bytes)");
  }
  if (!looksLikeAudio(_0xd082a5)) {
    throw new Error("Not a valid audio file (" + _0xd082a5.length + " bytes)");
  }
  return _0xd082a5;
}
async function searchVideo(_0x5a782e) {
  try {
    const _0x2f3d51 = await Promise.race([axios.get("https://api.nexray.eu.cc/search/youtube?q=" + encodeURIComponent(_0x5a782e), {
      timeout: SEARCH_TIMEOUT,
      headers: {
        "User-Agent": "VANGUARD-MD/1.0"
      }
    }), new Promise((_0x480120, _0x3566de) => setTimeout(() => _0x3566de(new Error("SEARCH_TIMEOUT")), SEARCH_TIMEOUT))]);
    const _0x21013e = _0x2f3d51.data;
    const _0x3a93ae = _0x21013e?.result;
    if (_0x21013e?.status === true && Array.isArray(_0x3a93ae) && _0x3a93ae.length) {
      const _0x15b510 = _0x3a93ae[0];
      if (_0x15b510?.url || _0x15b510?.id) {
        return {
          videoUrl: _0x15b510.url || "https://www.youtube.com/watch?v=" + _0x15b510.id,
          title: _0x15b510.title || "audio",
          duration: _0x15b510.duration || undefined,
          author: _0x15b510.channel || undefined
        };
      }
    }
  } catch (_0x4d18ef) {
    console.warn("[searchVideo] Nexray API failed, trying yt-search fallback:", _0x4d18ef.message);
  }
  if (yts) {
    try {
      const _0x383031 = await Promise.race([yts(_0x5a782e), new Promise((_0x5d2ed7, _0x6a1e1e) => setTimeout(() => _0x6a1e1e(new Error("SEARCH_TIMEOUT")), SEARCH_TIMEOUT))]);
      if (!_0x383031 || !_0x383031.videos || !_0x383031.videos.length) {
        throw new Error("NO_RESULTS");
      }
      const _0x36047d = _0x383031.videos[0];
      if (!_0x36047d || !_0x36047d.url) {
        throw new Error("NO_RESULTS");
      }
      return {
        videoUrl: _0x36047d.url,
        title: _0x36047d.title || "audio",
        duration: _0x36047d.timestamp || undefined,
        author: _0x36047d.author && _0x36047d.author.name || undefined
      };
    } catch (_0x3f5514) {
      if (_0x3f5514.message === "SEARCH_TIMEOUT") {
        throw _0x3f5514;
      }
      throw new Error("NO_RESULTS");
    }
  }
  throw new Error("NO_RESULTS");
}
const sanitizeFileName = _0x40599a => String(_0x40599a || "media").replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, " ").trim() || "media";
function formatDuration(_0x52e3e1) {
  if (!_0x52e3e1 && _0x52e3e1 !== 0) {
    return undefined;
  }
  if (typeof _0x52e3e1 === "string") {
    const _0x206e58 = _0x52e3e1.match(/^([\d.]+)\s*min/i);
    if (_0x206e58) {
      const _0x156ac7 = Math.round(parseFloat(_0x206e58[1]) * 60);
      return Math.floor(_0x156ac7 / 60) + ":" + String(_0x156ac7 % 60).padStart(2, "0");
    }
    if (_0x52e3e1.includes(":")) {
      return _0x52e3e1;
    }
  }
  const _0x44b4ef = Number(_0x52e3e1);
  if (!Number.isFinite(_0x44b4ef) || _0x44b4ef <= 0) {
    return undefined;
  }
  return Math.floor(_0x44b4ef / 60) + ":" + String(Math.floor(_0x44b4ef % 60)).padStart(2, "0");
}
function raceFirstSuccess(_0xfc6f3) {
  return new Promise((_0x15133b, _0x2cce20) => {
    let _0x25b66d = false;
    let _0x47a848 = 0;
    _0xfc6f3.forEach(_0x9b646 => {
      Promise.resolve(_0x9b646).then(_0x3b038e => {
        if (_0x25b66d) {
          return;
        }
        _0x25b66d = true;
        _0x15133b(_0x3b038e);
      }).catch(() => {
        _0x47a848++;
        if (!_0x25b66d && _0x47a848 === _0xfc6f3.length) {
          _0x2cce20(new Error("ALL_FAILED"));
        }
      });
    });
  });
}
async function sendAudio(_0x3eab12, _0x5c50b2, _0x390dc0, _0x586b30, _0xc963e5, _0xdd1a37, _0x2b443f) {
  const _0x380f96 = _0xc963e5.title || "audio";
  const _0x28ab60 = sanitizeFileName(_0x380f96) + ".mp3";
  let _0x3939dd = "🎵 *" + _0x380f96 + "*";
  const _0x296c49 = formatDuration(_0xc963e5.duration);
  if (_0x296c49) {
    _0x3939dd += "\n⏱️ *Duration:* " + _0x296c49;
  }
  _0x3939dd += "\n\n> _Powered by " + _0xdd1a37 + "_";
  if (_0x2b443f === "document") {
    await _0x3eab12.sendMessage(_0x5c50b2, {
      document: _0x586b30,
      mimetype: "audio/mpeg",
      fileName: _0x28ab60,
      caption: _0x3939dd
    }, {
      quoted: _0x390dc0
    });
  } else {
    await _0x3eab12.sendMessage(_0x5c50b2, {
      audio: _0x586b30,
      mimetype: "audio/mpeg",
      ptt: false,
      fileName: _0x28ab60,
      caption: _0x3939dd
    }, {
      quoted: _0x390dc0
    });
  }
}
async function processSingleSong(_0x18213d, _0x444226, _0x17d49c, _0x3cba08, _0x355d15, _0xdd4eb4, _0x3ee9ab) {
  let _0x188278;
  let _0x231863;
  let _0x2137bd;
  let _0x3f3df8;
  const _0x5e96d2 = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(_0x3cba08);
  if (_0x5e96d2) {
    _0x188278 = _0x3cba08;
    _0x231863 = "audio";
    if (_0x3ee9ab) {
      await _0x3ee9ab("⌛").catch(() => {});
    }
  } else {
    const _0x175b53 = await searchVideo(_0x3cba08);
    _0x188278 = _0x175b53.videoUrl;
    _0x231863 = _0x175b53.title;
    _0x2137bd = _0x175b53.duration;
    _0x3f3df8 = _0x175b53.author;
    if (_0x3ee9ab) {
      await _0x3ee9ab("⌛").catch(() => {});
    }
  }
  let _0x174c3a = null;
  let _0x381357 = null;
  let _0x4a11f0 = null;
  const _0x4c0e18 = [];
  for (const _0x41f0d3 of PROVIDERS) {
    try {
      const _0x27a3d0 = await _0x41f0d3.getInfo(_0x188278);
      const _0x404650 = await downloadBuffer(_0x27a3d0.downloadUrl);
      const _0xconverted = await toAudio(_0x404650, "mp3");
      if (!_0xconverted || _0xconverted.length < 5000) {
        throw new Error("Converted audio too small");
      }
      _0x174c3a = { info: _0x27a3d0, provider: _0x41f0d3.name };
      _0x381357 = _0xconverted;
      break;
    } catch (_0xproviderError) {
      _0x4c0e18.push(_0x41f0d3.name + ": " + _0xproviderError.message);
      console.warn("[audioDownloader] Provider " + _0x41f0d3.name + " failed; trying next provider:", _0xproviderError.message);
    }
  }
  if (!_0x174c3a || !_0x381357) {
    throw new Error("ALL_AUDIO_PROVIDERS_FAILED: " + _0x4c0e18.join("; "));
  }
  if (_0x174c3a.info.title) {
    _0x231863 = _0x174c3a.info.title;
  }
  if (_0x174c3a.info.duration) {
    _0x2137bd = _0x174c3a.info.duration;
  }
  await sendAudio(_0x18213d, _0x444226, _0x17d49c, _0x381357, {
    title: _0x231863,
    duration: _0x2137bd
  }, _0xdd4eb4, _0x355d15);
  console.log("[pool] ✅ " + _0x3cba08 + " via " + _0x174c3a.provider);
}
async function processMultiSong(_0x5573ab, _0x50fb6e, _0x37a330, _0x244b48, _0x281536, _0x27cd24) {
  const _0x20421a = {
    success: 0,
    failed: 0,
    total: _0x244b48.length
  };
  const _0x45fb6b = _0x244b48.map(_0x559bf9 => ({
    song: _0x559bf9,
    tried: new Set()
  }));
  let _0x30a619 = 0;
  const _0xc1ac3b = new Set();
  function _0x109f66() {
    for (const _0xff8178 of _0xc1ac3b) {
      _0xff8178();
    }
    _0xc1ac3b.clear();
  }
  function _0x3e373f(_0x42426e = POLL_INTERVAL) {
    return new Promise(_0x5a7587 => {
      const _0x1c43ae = setTimeout(() => {
        _0xc1ac3b.delete(_0x5a7587);
        _0x5a7587();
      }, _0x42426e);
      _0xc1ac3b.add(() => {
        clearTimeout(_0x1c43ae);
        _0x5a7587();
      });
    });
  }
  async function _0x4a34a0(_0x1cad4c) {
    while (true) {
      if (_0x45fb6b.length === 0 && _0x30a619 === 0) {
        return;
      }
      if (_0x45fb6b.length === 1 && _0x30a619 === 0) {
        const _0x30613d = _0x45fb6b.shift();
        _0x30a619++;
        try {
          await processSingleSong(_0x5573ab, _0x50fb6e, _0x37a330, _0x30613d.song, _0x281536, _0x27cd24);
          _0x20421a.success++;
        } catch (_0x216ea0) {
          console.error("[pool] ❌ last song \"" + _0x30613d.song + "\":", _0x216ea0.message);
          _0x20421a.failed++;
        }
        _0x30a619--;
        _0x109f66();
        continue;
      }
      const _0x590915 = _0x45fb6b.findIndex(_0x46f6bc => !_0x46f6bc.tried.has(_0x1cad4c.name));
      if (_0x590915 === -1) {
        await _0x3e373f();
        continue;
      }
      const _0x1f7030 = _0x45fb6b.splice(_0x590915, 1)[0];
      _0x30a619++;
      let _0x28efbd = false;
      try {
        let _0x2ec6fc;
        const _0x4f0b13 = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//i.test(_0x1f7030.song);
        if (_0x4f0b13) {
          _0x2ec6fc = _0x1f7030.song;
        } else {
          const _0x3e64f9 = await searchVideo(_0x1f7030.song);
          _0x2ec6fc = _0x3e64f9.videoUrl;
          _0x1f7030._searchTitle = _0x3e64f9.title;
          _0x1f7030._searchDuration = _0x3e64f9.duration;
        }
        const _0x20bf27 = new AbortController();
        const _0x237242 = await _0x1cad4c.getInfo(_0x2ec6fc, _0x20bf27.signal);
        const _0x5e70d5 = await downloadBuffer(_0x237242.downloadUrl);
        const _0xd633c0 = await toAudio(_0x5e70d5, "mp3");
        if (!_0xd633c0 || _0xd633c0.length < 5000) {
          throw new Error("Converted audio too small");
        }
        await sendAudio(_0x5573ab, _0x50fb6e, _0x37a330, _0xd633c0, {
          title: _0x237242.title || _0x1f7030._searchTitle || _0x1f7030.song,
          duration: _0x237242.duration || _0x1f7030._searchDuration || undefined
        }, _0x27cd24, _0x281536);
        _0x20421a.success++;
        _0x28efbd = true;
        console.log("[pool] ✅ \"" + _0x1f7030.song + "\" via " + _0x1cad4c.name + " (" + _0x20421a.success + "/" + _0x20421a.total + ")");
      } catch (_0x1566d7) {
        _0x1f7030.tried.add(_0x1cad4c.name);
        const _0x50bb8a = PROVIDERS.length - _0x1f7030.tried.size;
        if (_0x50bb8a > 0) {
          _0x45fb6b.push(_0x1f7030);
          console.log("[pool] ⟳ \"" + _0x1f7030.song + "\" requeued after " + _0x1cad4c.name + " failed (" + _0x1f7030.tried.size + "/" + PROVIDERS.length + " tried) — " + _0x1566d7.message);
        } else {
          _0x20421a.failed++;
          console.log("[pool] ⛔ \"" + _0x1f7030.song + "\" failed all providers");
        }
      } finally {
        _0x30a619--;
        _0x109f66();
      }
      if (_0x28efbd) {
        await sleep(SUCCESS_COOLDOWN);
      }
    }
  }
  await Promise.all(PROVIDERS.map(_0x5bb65a => _0x4a34a0(_0x5bb65a)));
  return _0x20421a;
}
module.exports = async (_0x42c093, _0x49c0c9 = "audio") => {
  const {
    sock: _0x5ccf06,
    msg: _0x3e58ee,
    jid: _0x27c741,
    args: _0x533d4d,
    reply: _0xd65788,
    react: _0xd75f30
  } = _0x42c093;
  const _0x4e34c5 = _0x42c093.prefix || ".";
  const _0xbb0e80 = _0x4e34c5 === "none" || _0x4e34c5 === "" ? "" : _0x4e34c5;
  const _0x50b6fd = _0xbb0e80 + (_0x42c093.command || "play");
  let _0x5eb0b2 = "";
  if (_0x3e58ee?.message) {
    _0x5eb0b2 = _0x3e58ee.message.conversation || _0x3e58ee.message.extendedTextMessage?.text || "";
  }
  if (_0x5eb0b2) {
    const _0x163222 = new RegExp("^.*?" + _0x42c093.command + "\\s*", "i");
    _0x5eb0b2 = _0x5eb0b2.replace(_0x163222, "").trim();
  }
  if (!_0x5eb0b2) {
    _0x5eb0b2 = _0x533d4d.join("\n");
  }
  if (!_0x5eb0b2) {
    return _0xd65788("🎵 Usage: `" + _0x50b6fd + " <song name or YouTube link>");
  }
  const _0x20fca9 = config.botName || defaults.botName || "DIFASI BOT";
  const _0xcc0b13 = _0x5eb0b2.split("\n").map(_0x5e9201 => _0x5e9201.trim()).filter(_0x11158e => _0x11158e.length > 0);
  if (_0xcc0b13.length === 0) {
    return _0xd65788("🎵 No valid song names found.");
  }
  if (_0xcc0b13.length === 1) {
    try {
      await _0xd75f30("🔍");
      await processSingleSong(_0x5ccf06, _0x27c741, _0x3e58ee, _0xcc0b13[0], _0x49c0c9, _0x20fca9, _0xd75f30);
      await _0xd75f30("✅");
      setTimeout(() => {
        _0x5ccf06.sendMessage(_0x27c741, {
          react: {
            text: "",
            key: _0x3e58ee.key
          }
        }).catch(() => {});
      }, 3000);
    } catch (_0x1722b5) {
      console.error("[audioDownloader]", _0x1722b5.message);
      await _0xd75f30("❌");
      if (_0x1722b5.message === "NO_RESULTS") {
        return _0xd65788("🔍 *Song not found*\n\nNo YouTube results for: *" + _0xcc0b13[0] + "*");
      }
      if (_0x1722b5.message === "SEARCH_TIMEOUT") {
        return _0xd65788("🔍 Search is slow right now. Please try again in a moment.");
      }
      return _0xd65788("🎵 Failed to download. Please try again later.");
    }
    return;
  }
  let _0xdb7bc5 = _0xcc0b13;
  if (_0xcc0b13.length > 10) {
    await _0xd65788("> 🗿 Farming First 10 bruhh ..");
    _0xdb7bc5 = _0xcc0b13.slice(0, 10);
  } else {
    await _0xd65788("> " + _0xcc0b13.length + "🗿? , Alright Wait ...");
  }
  await _0xd75f30("⏳");
  const _0x15bb3b = await processMultiSong(_0x5ccf06, _0x27c741, _0x3e58ee, _0xdb7bc5, _0x49c0c9, _0x20fca9);
  await _0xd75f30("✅");
  setTimeout(() => {
    _0x5ccf06.sendMessage(_0x27c741, {
      react: {
        text: "",
        key: _0x3e58ee.key
      }
    }).catch(() => {});
  }, 3000);
  return _0xd65788("✅Success: " + _0x15bb3b.success + "\n✖️Failed : " + _0x15bb3b.failed);
};