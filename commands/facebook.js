const axios = require("axios");
const { assertSafeDownloadUrl } = require("../lib/safeDownloadUrl");
const AXIOS_OPTS = {
  timeout: 20000,
  headers: {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    Accept: "*/*"
  }
};
const resolveUrl = async _0x32e1ee => {
  try {
    const _0x26222e = await axios.get(_0x32e1ee, {
      timeout: 20000,
      maxRedirects: 5,
      beforeRedirect: options => assertSafeDownloadUrl(options.href || (options.protocol + "//" + options.hostname + options.path)),
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });
    return _0x26222e?.request?.res?.responseUrl || _0x32e1ee;
  } catch (_0x594a7b) {
    return _0x32e1ee;
  }
};
const parseVideoUrl = _0x49f5e6 => {
  if (!_0x49f5e6) {
    return null;
  }
  if (_0x49f5e6.result) {
    if (_0x49f5e6.result.media) {
      return _0x49f5e6.result.media.video_hd || _0x49f5e6.result.media.video_sd;
    }
    if (typeof _0x49f5e6.result === "string" && _0x49f5e6.result.startsWith("http")) {
      return _0x49f5e6.result;
    }
    if (_0x49f5e6.result.url) {
      return _0x49f5e6.result.url;
    }
    if (_0x49f5e6.result.download) {
      return _0x49f5e6.result.download;
    }
    if (_0x49f5e6.result.video) {
      return _0x49f5e6.result.video;
    }
  }
  if (_0x49f5e6.data) {
    if (typeof _0x49f5e6.data === "string" && _0x49f5e6.data.startsWith("http")) {
      return _0x49f5e6.data;
    }
    if (typeof _0x49f5e6.data === "object" && !Array.isArray(_0x49f5e6.data)) {
      if (_0x49f5e6.data.url) {
        return _0x49f5e6.data.url;
      }
      if (_0x49f5e6.data.download) {
        return _0x49f5e6.data.download;
      }
      if (_0x49f5e6.data.video) {
        return _0x49f5e6.data.video;
      }
    }
    if (Array.isArray(_0x49f5e6.data) && _0x49f5e6.data.length > 0) {
      const _0x5440fb = _0x49f5e6.data.find(_0x11e702 => _0x11e702.quality === "HD" && _0x11e702.url);
      const _0x38f69f = _0x49f5e6.data.find(_0x39bcac => _0x39bcac.quality === "SD" && _0x39bcac.url);
      return _0x5440fb?.url || _0x38f69f?.url || _0x49f5e6.data[0]?.url;
    }
  }
  if (_0x49f5e6.url) {
    return _0x49f5e6.url;
  }
  if (_0x49f5e6.download) {
    return _0x49f5e6.download;
  }
  if (_0x49f5e6.video) {
    if (typeof _0x49f5e6.video === "string") {
      return _0x49f5e6.video;
    } else {
      return _0x49f5e6.video?.url;
    }
  }
  return null;
};
const parseTitle = _0x5ac809 => {
  return _0x5ac809?.result?.info?.title || _0x5ac809?.result?.title || _0x5ac809?.data?.title || _0x5ac809?.title || "Facebook Video";
};
const fetchFromApi = async _0x5a4598 => {
  const _0xe1f08d = await axios.get("https://api.hanggts.xyz/download/facebook?url=" + encodeURIComponent(_0x5a4598), {
    ...AXIOS_OPTS,
    validateStatus: _0x184cc1 => _0x184cc1 >= 200 && _0x184cc1 < 500
  });
  const _0x295771 = parseVideoUrl(_0xe1f08d.data);
  if (!_0x295771) {
    throw new Error("no video url in response");
  }
  return {
    download: _0x295771,
    title: parseTitle(_0xe1f08d.data)
  };
};
module.exports = async _0x2758e0 => {
  const {
    sock: _0x5c2bf0,
    msg: _0x32ce00,
    jid: _0x3ecdaa,
    args: _0x185816,
    reply: _0x8fd713
  } = _0x2758e0;
  const _0x1cf922 = require("../config");
  const _0x465a19 = require("../defaults");
  const _0x2be06c = _0x185816.join(" ").trim();
  if (!_0x2be06c) {
    return _0x8fd713("📘 *FACEBOOK DOWNLOADER*\n_Usage: .facebook <facebook link>_\n");
  }
  let _0xfacebookInput;
  try { _0xfacebookInput = new URL(_0x2be06c); } catch { return _0x8fd713("❌ Invalid Facebook link!"); }
  if (_0xfacebookInput.protocol !== "https:" || !/(^|\.)facebook\.com$|(^|\.)fb\.watch$/i.test(_0xfacebookInput.hostname)) {
    return _0x8fd713("❌ That is not a Facebook link!");
  }
  await _0x8fd713("⏳ *Downloading Facebook video...*");
  let _0x48bdab;
  try {
    const _0x11d692 = await resolveUrl(_0x2be06c);
    try {
      _0x48bdab = await fetchFromApi(_0x11d692);
    } catch (_0x5ec7b0) {
      _0x48bdab = await fetchFromApi(_0x2be06c);
    }
  } catch (_0x44f57a) {
    return _0x8fd713("❌ Failed to get video URL. The video may be private or unavailable.");
  }
  try { _0x48bdab.download = assertSafeDownloadUrl(_0x48bdab.download); } catch { return _0x8fd713("❌ Provider returned an unsafe download link."); }
  const _0x13d5a8 = _0x1cf922.botName || _0x465a19.botName || "DIFASI BOT";
  const _0x39d2f4 = "*" + _0x48bdab.title + "*\n━━━━━━━━━━━━━━━━━━━━━\n> _Powered by " + _0x13d5a8 + "_ 🔥";
  try {
    await _0x5c2bf0.sendMessage(_0x3ecdaa, {
      video: {
        url: _0x48bdab.download
      },
      mimetype: "video/mp4",
      caption: _0x39d2f4
    }, {
      quoted: _0x32ce00
    });
  } catch (_0x54ed51) {
    try {
      const {
        data: _0x1f1a64
      } = await axios.get(_0x48bdab.download, {
        responseType: "arraybuffer",
        timeout: 60000,
        maxContentLength: 83886080,
        maxBodyLength: 83886080,
        maxRedirects: 5,
        beforeRedirect: options => assertSafeDownloadUrl(options.href || (options.protocol + "//" + options.hostname + options.path)),
        headers: {
          "User-Agent": "Mozilla/5.0",
          Referer: "https://www.facebook.com/"
        }
      });
      await _0x5c2bf0.sendMessage(_0x3ecdaa, {
        video: Buffer.from(_0x1f1a64),
        mimetype: "video/mp4",
        caption: _0x39d2f4
      }, {
        quoted: _0x32ce00
      });
    } catch (_0x34c881) {
      await _0x8fd713("❌ Failed to send video: " + _0x34c881.message);
    }
  }
};