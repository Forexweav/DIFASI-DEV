const fs = require("fs");
const path = require("path");
const {
  tmpdir
} = require("os");
const {
  execFile
} = require("child_process");
const {
  pipeline
} = require("stream/promises");
const {
  Transform
} = require("stream");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  Shazam
} = require("node-shazam");
const shazam = new Shazam();
const MEDIA_TYPES = [{
  key: "audioMessage",
  type: "audio",
  ext: ".mp3"
}, {
  key: "videoMessage",
  type: "video",
  ext: ".mp4"
}];
const MAX_FILE_SIZE_MB = 50;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
const SHAZAM_TIMEOUT_MS = 25000;
const FFMPEG_TIMEOUT_MS = 90000;
const RETRY_DELAYS_MS = [3000, 6000];
const MAX_ATTEMPTS = 3;
async function streamMediaToDisk(_0x585648, _0x563da0) {
  if (!_0x585648) {
    return null;
  }
  for (const {
    key: _0xb610d2,
    type: _0x4517a1,
    ext: _0x2ad71d
  } of MEDIA_TYPES) {
    if (!_0x585648[_0xb610d2]) {
      continue;
    }
    const _0x5ee846 = _0x585648[_0xb610d2]?.fileLength ? Number(_0x585648[_0xb610d2].fileLength) : null;
    if (_0x5ee846 && _0x5ee846 > MAX_FILE_SIZE_BYTES) {
      throw new Error("Media too large (" + (_0x5ee846 / 1024 / 1024).toFixed(1) + "MB). Max: " + MAX_FILE_SIZE_MB + "MB");
    }
    const _0x314951 = _0x563da0 || path.join(tmpdir(), "vanguard_shazam_" + Date.now() + _0x2ad71d);
    try {
      const _0x8b2045 = await downloadContentFromMessage(_0x585648[_0xb610d2], _0x4517a1);
      const _0x52ee1e = fs.createWriteStream(_0x314951);
      let _0x309583 = 0;
      const _0x2d347b = new Transform({
        transform(_0x5d7f5a, _0x49f2cd, _0xafc398) {
          _0x309583 += _0x5d7f5a.length;
          if (_0x309583 > MAX_FILE_SIZE_BYTES) {
            _0x52ee1e.destroy();
            return _0xafc398(new Error("Stream exceeded " + MAX_FILE_SIZE_MB + "MB limit mid-download"));
          }
          _0xafc398(null, _0x5d7f5a);
        }
      });
      await pipeline(_0x8b2045, _0x2d347b, _0x52ee1e);
      if (fs.statSync(_0x314951).size === 0) {
        throw new Error("Downloaded file is empty");
      }
      return {
        filePath: _0x314951,
        ext: _0x2ad71d,
        type: _0xb610d2
      };
    } catch (_0x452de6) {
      try {
        fs.unlinkSync(_0x314951);
      } catch (_0x17023a) {}
      throw _0x452de6;
    }
  }
  return null;
}
function extractAudioFromVideo(_0x1890ff) {
  return new Promise((_0x13788b, _0x15e44d) => {
    const _0x28e25b = _0x1890ff.replace(path.extname(_0x1890ff), ".audio.mp3");
    const _0x1c66dd = ["-y", "-i", _0x1890ff, "-vn", "-acodec", "libmp3lame", "-ar", "44100", "-ac", "2", "-b:a", "128k", "-t", "180", _0x28e25b];
    execFile("ffmpeg", _0x1c66dd, {
      timeout: FFMPEG_TIMEOUT_MS
    }, _0x2ed5c2 => {
      if (_0x2ed5c2) {
        return _0x15e44d(new Error("ffmpeg failed: " + _0x2ed5c2.message));
      }
      if (!fs.existsSync(_0x28e25b) || fs.statSync(_0x28e25b).size === 0) {
        return _0x15e44d(new Error("ffmpeg produced an empty audio file"));
      }
      _0x13788b(_0x28e25b);
    });
  });
}
async function recogniseWithRetry(_0x3b8e40) {
  let _0x70df84 = null;
  for (let _0x31456c = 1; _0x31456c <= MAX_ATTEMPTS; _0x31456c++) {
    try {
      console.log("[shazam] Attempt " + _0x31456c + "/" + MAX_ATTEMPTS);
      const _0x174e8 = await Promise.race([shazam.recognise(_0x3b8e40, "en-US"), new Promise((_0x4ee136, _0x418f0a) => setTimeout(() => _0x418f0a(new Error("Shazam timeout")), SHAZAM_TIMEOUT_MS))]);
      if (_0x174e8?.track) {
        return _0x174e8;
      }
      _0x70df84 = new Error("No match in Shazam response");
    } catch (_0x2f1ab9) {
      _0x70df84 = _0x2f1ab9;
      console.warn("[shazam] Attempt " + _0x31456c + " failed: " + _0x2f1ab9.message);
    }
    if (_0x31456c < MAX_ATTEMPTS) {
      const _0x25c9e4 = RETRY_DELAYS_MS[_0x31456c - 1] ?? 6000;
      console.log("[shazam] Retrying in " + _0x25c9e4 / 1000 + "s...");
      await new Promise(_0x5e597d => setTimeout(_0x5e597d, _0x25c9e4));
    }
  }
  throw _0x70df84 ?? new Error("All Shazam attempts exhausted");
}
function formatResult(_0x3b8a76) {
  const _0x88f168 = _0x3b8a76.sections?.find(_0x44a28a => _0x44a28a.type === "SONG");
  const _0x38937c = _0x3b8a76.title || "Unknown";
  const _0x37484b = _0x3b8a76.subtitle || "Unknown";
  const _0x503bfa = _0x88f168?.metadata?.find(_0x371357 => _0x371357.title === "Album")?.text || null;
  const _0x215213 = _0x88f168?.metadata?.find(_0x2c3df1 => _0x2c3df1.title === "Released")?.text || null;
  const _0x1474a8 = _0x3b8a76.genres?.primary || null;
  const _0x16806b = _0x3b8a76.hub?.providers?.find(_0x237f05 => _0x237f05.type === "SPOTIFY")?.actions?.[0]?.uri || null;
  const _0x502ef4 = ["*" + _0x38937c + "*", "*Artist:* " + _0x37484b];
  if (_0x503bfa) {
    _0x502ef4.push("💿*Album:* " + _0x503bfa);
  }
  if (_0x1474a8) {
    _0x502ef4.push("*💝Genre:* " + _0x1474a8);
  }
  if (_0x215213) {
    _0x502ef4.push("⏰*Year:* " + _0x215213);
  }
  if (_0x16806b) {
    _0x502ef4.push("\n _⛓️‍💥*Spotify:* " + _0x16806b + "_");
  }
  return _0x502ef4.join("\n");
}
function cleanReason(_0x480e0e) {
  const _0x25d36e = _0x480e0e?.message || String(_0x480e0e);
  if (_0x25d36e.includes("too large")) {
    return _0x25d36e;
  }
  if (_0x25d36e.includes("exceeded")) {
    return _0x25d36e;
  }
  if (_0x25d36e.includes("timeout")) {
    return "Shazam timed out — try a shorter or clearer clip";
  }
  if (_0x25d36e.includes("No match")) {
    return "Song not recognized — try a clearer or longer clip";
  }
  if (_0x25d36e.includes("ffmpeg")) {
    return "Could not extract audio from video";
  }
  if (_0x25d36e.includes("empty")) {
    return "Downloaded file was empty — media may be corrupted";
  }
  if (/ENOTFOUND|ECONNRESET|network/i.test(_0x25d36e)) {
    return "Network error reaching Shazam";
  }
  if (_0x25d36e.includes("All Shazam")) {
    return "All retry attempts exhausted without a match";
  }
  return _0x25d36e.slice(0, 120);
}
module.exports = async _0x11187a => {
  const {
    sock: _0x15791c,
    msg: _0x2488b6,
    jid: _0x42dd3c,
    quoted: _0x4eca84,
    reply: _0x456bca,
    prefix: _0x481e2e,
    command: _0x2d6575
  } = _0x11187a;
  const _0x16811c = _0x2488b6.message;
  const _0x5c310e = _0x4eca84?.message || null;
  const _0x4da887 = path.join(tmpdir(), "vanguard_shazam_" + Date.now() + ".tmp");
  let _0x5e6d99 = null;
  try {
    let _0x538123 = null;
    try {
      _0x538123 = await streamMediaToDisk(_0x16811c, _0x4da887);
    } catch (_0x54e15b) {
      if (_0x54e15b.message.includes("too large") || _0x54e15b.message.includes("exceeded")) {
        return _0x456bca("❌ " + _0x54e15b.message);
      }
      throw _0x54e15b;
    }
    if (!_0x538123 && _0x5c310e) {
      try {
        _0x538123 = await streamMediaToDisk(_0x5c310e, _0x4da887);
      } catch (_0x5c25bc) {
        if (_0x5c25bc.message.includes("too large") || _0x5c25bc.message.includes("exceeded")) {
          return _0x456bca("❌ " + _0x5c25bc.message);
        }
        throw _0x5c25bc;
      }
    }
    if (!_0x538123) {
      return _0x456bca("❌ Reply to an audio or video with " + _0x481e2e + _0x2d6575);
    }
    _0x5e6d99 = _0x538123.filePath;
    if (_0x538123.type === "videoMessage") {
      _0x5e6d99 = await extractAudioFromVideo(_0x538123.filePath);
    }
    const _0x55409d = await recogniseWithRetry(_0x5e6d99);
    await _0x456bca(formatResult(_0x55409d.track));
  } catch (_0x2135a3) {
    console.error("[shazam] Error:", _0x2135a3.message);
    await _0x456bca("❌ " + cleanReason(_0x2135a3));
  } finally {
    if (_0x5e6d99 && _0x5e6d99 !== _0x4da887) {
      try {
        fs.unlinkSync(_0x5e6d99);
      } catch (_0xadba07) {}
    }
    try {
      fs.unlinkSync(_0x4da887);
    } catch (_0xbc0077) {}
  }
};