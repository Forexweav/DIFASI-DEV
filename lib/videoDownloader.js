'use strict';

const axios = require("axios");
const { assertSafeDownloadUrl } = require("./safeDownloadUrl");
const API_TIMEOUT = 30000;
const DL_TIMEOUT = 60000;
const MAX_SIZE = 83886080;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*"
};
const PROVIDERS = [{
  name: "wolvarex",
  async getInfo(_0x1b0b67, _0xfeb3e0) {
    const _0x4767c7 = "https://apix.wolvarex.com/download/mp4?url=" + encodeURIComponent(_0x1b0b67) + "&provider=savetube&key=wxa_f_2a17b79830";
    const {
      data: _0x5332b8
    } = await axios.get(_0x4767c7, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0xfeb3e0
    });
    if (_0x5332b8 && _0x5332b8.success && _0x5332b8.downloadUrl) {
      return {
        download: _0x5332b8.downloadUrl,
        title: _0x5332b8.title || "Video",
        thumbnail: _0x5332b8.thumbnail
      };
    }
    throw new Error("wolvarex failed");
  }
}, {
  name: "princetechn",
  async getInfo(_0x3bdf42, _0x115809) {
    const _0x5b82bb = "https://api.princetechn.com/api/download/ytv?apikey=prince&url=" + encodeURIComponent(_0x3bdf42);
    const {
      data: _0x392ea3
    } = await axios.get(_0x5b82bb, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x115809
    });
    if (_0x392ea3 && _0x392ea3.success && _0x392ea3.result && _0x392ea3.result.downloadUrl) {
      return {
        download: _0x392ea3.result.downloadUrl,
        title: _0x392ea3.result.title || "Video",
        thumbnail: _0x392ea3.result.thumbnail
      };
    }
    throw new Error("princetechn failed");
  }
}, {
  name: "faa",
  async getInfo(_0xfcb384, _0x12cb41) {
    const _0x867198 = "https://api-faa.my.id/faa/ytmp4?url=" + encodeURIComponent(_0xfcb384);
    const {
      data: _0x5e9314
    } = await axios.get(_0x867198, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x12cb41
    });
    if (_0x5e9314 && _0x5e9314.status && _0x5e9314.result && _0x5e9314.result.download_url) {
      return {
        download: _0x5e9314.result.download_url,
        title: _0x5e9314.result.title || "Video"
      };
    }
    throw new Error("faa failed");
  }
}, {
  name: "nexray_savetube",
  async getInfo(_0x47b96b, _0x95072e) {
    const _0x416e88 = "https://api.nexray.eu.cc/downloader/savetube?url=" + encodeURIComponent(_0x47b96b) + "&quality=720";
    const {
      data: _0x10aa41
    } = await axios.get(_0x416e88, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x95072e
    });
    if (_0x10aa41 && _0x10aa41.status && _0x10aa41.result && _0x10aa41.result.url) {
      return {
        download: _0x10aa41.result.url,
        title: _0x10aa41.result.title || "Video",
        thumbnail: _0x10aa41.result.thumbnail
      };
    }
    throw new Error("nexray_savetube failed");
  }
}, {
  name: "yupra",
  async getInfo(_0x560e94, _0xc47898) {
    const _0x727c4b = "https://api.yupra.my.id/api/downloader/ytmp4?url=" + encodeURIComponent(_0x560e94);
    const {
      data: _0x274ff6
    } = await axios.get(_0x727c4b, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0xc47898
    });
    if (_0x274ff6 && _0x274ff6.success && _0x274ff6.data && _0x274ff6.data.download_url) {
      return {
        download: _0x274ff6.data.download_url,
        title: _0x274ff6.data.title || "Video"
      };
    }
    throw new Error("yupra failed");
  }
}, {
  name: "okatsu",
  async getInfo(_0x3655fa, _0xb56661) {
    const _0x1ac63d = "https://okatsu-rolezapiiz.vercel.app/downloader/ytmp4?url=" + encodeURIComponent(_0x3655fa);
    const {
      data: _0x478097
    } = await axios.get(_0x1ac63d, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0xb56661
    });
    if (_0x478097 && _0x478097.result && _0x478097.result.mp4) {
      return {
        download: _0x478097.result.mp4,
        title: _0x478097.result.title || "Video"
      };
    }
    throw new Error("okatsu failed");
  }
}, {
  name: "eliteprotech",
  async getInfo(_0x1632b1, _0x4c01ab) {
    const _0x43300a = "https://eliteprotech-apis.zone.id/download/ytmp4?url=" + encodeURIComponent(_0x1632b1);
    const {
      data: _0x159330
    } = await axios.get(_0x43300a, {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x4c01ab
    });
    if (_0x159330 && _0x159330.status === true && _0x159330.result && _0x159330.result.url) {
      return {
        download: _0x159330.result.url,
        title: _0x159330.result.title || "Video"
      };
    }
    throw new Error("eliteprotech failed");
  }
}];
function raceFirstSuccess(_0x3f1f95) {
  return new Promise((_0x2840a0, _0xe4fb87) => {
    let _0x5c4ba1 = false;
    let _0x2c8f8e = 0;
    _0x3f1f95.forEach(_0x90c2df => {
      Promise.resolve(_0x90c2df).then(_0x54bf27 => {
        if (_0x5c4ba1) {
          return;
        }
        _0x5c4ba1 = true;
        _0x2840a0(_0x54bf27);
      }).catch(() => {
        _0x2c8f8e++;
        if (!_0x5c4ba1 && _0x2c8f8e === _0x3f1f95.length) {
          _0xe4fb87(new Error("ALL_FAILED"));
        }
      });
    });
  });
}
async function raceProviders(_0x55eb5b, _0x2e47f0 = new Set()) {
  const _0x3f367b = PROVIDERS.filter(_0x21004d => !_0x2e47f0.has(_0x21004d.name));
  if (!_0x3f367b.length) {
    throw new Error("ALL_FAILED");
  }
  const _0x46dc81 = _0x3f367b.map(() => new AbortController());
  const _0x14bd47 = _0x3f367b.map((_0x512431, _0x1de6f1) => _0x512431.getInfo(_0x55eb5b, _0x46dc81[_0x1de6f1].signal).then(_0x21b1f2 => ({
    info: _0x21b1f2,
    provider: _0x512431.name,
    index: _0x1de6f1
  })));
  const _0x175017 = await raceFirstSuccess(_0x14bd47);
  _0x46dc81.forEach((_0x3b067f, _0x3a3554) => {
    if (_0x3a3554 !== _0x175017.index) {
      _0x3b067f.abort();
    }
  });
  return _0x175017;
}
async function fetchVideoBuffer(_0x10231b) {
  const _0x5add77 = new Set();
  while (_0x5add77.size < PROVIDERS.length) {
    let _0x5cd6c3;
    try {
      _0x5cd6c3 = await raceProviders(_0x10231b, _0x5add77);
    } catch (_0x56ddff) {
      break;
    }
    try {
      console.log("[VIDEO_DL] Testing download from " + _0x5cd6c3.provider + "...");
      const _0x5aa399 = await axios.get(assertSafeDownloadUrl(_0x5cd6c3.info.download), {
        responseType: "arraybuffer",
        timeout: DL_TIMEOUT,
        maxContentLength: MAX_SIZE,
        maxBodyLength: MAX_SIZE,
        maxRedirects: 5,
        beforeRedirect: options => assertSafeDownloadUrl(options.href || (options.protocol + "//" + options.hostname + options.path)),
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          Accept: "*/*"
        }
      });
      const _0x2689f1 = Buffer.from(_0x5aa399.data);
      if (_0x2689f1.toString("utf8", 0, 200).toLowerCase().includes("<!doctype html>") || _0x2689f1.toString("utf8", 0, 200).toLowerCase().includes("<html")) {
        throw new Error("HTML page instead of video");
      }
      if (_0x2689f1.length < 10000) {
        throw new Error("File is too small (corrupted)");
      }
      const _0x5ddbce = _0x2689f1.indexOf("ftyp") > 0 && _0x2689f1.indexOf("ftyp") < 20;
      if (!_0x5ddbce) {
        throw new Error("Not a valid MP4 file");
      }
      return {
        buffer: _0x2689f1,
        info: _0x5cd6c3.info
      };
    } catch (_0x438735) {
      console.error("[VIDEO_DL] Provider " + _0x5cd6c3.provider + " buffer failed: " + _0x438735.message);
      _0x5add77.add(_0x5cd6c3.provider);
    }
  }
  throw new Error("ALL_FAILED");
}
module.exports = {
  fetchVideoBuffer: fetchVideoBuffer
};