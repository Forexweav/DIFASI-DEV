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
async function streamMediaToDisk(_0x261c2d, _0x1c0b7e) {
  if (!_0x261c2d) {
    return null;
  }
  for (const {
    key: _0x245a56,
    type: _0x5c4f34,
    ext: _0x2e2905
  } of MEDIA_TYPES) {
    if (!_0x261c2d[_0x245a56]) {
      continue;
    }
    const _0x2247e3 = _0x261c2d[_0x245a56]?.fileLength ? Number(_0x261c2d[_0x245a56].fileLength) : null;
    if (_0x2247e3 && _0x2247e3 > MAX_FILE_SIZE_BYTES) {
      throw new Error("Media too large (" + (_0x2247e3 / 1024 / 1024).toFixed(1) + "MB). Max: " + MAX_FILE_SIZE_MB + "MB");
    }
    const _0x55dd32 = _0x1c0b7e || path.join(tmpdir(), "vanguard_shazam_" + Date.now() + _0x2e2905);
    try {
      const _0x12820d = await downloadContentFromMessage(_0x261c2d[_0x245a56], _0x5c4f34);
      const _0x57b6ad = fs.createWriteStream(_0x55dd32);
      let _0x58098f = 0;
      const _0x391c85 = new Transform({
        transform(_0x2435ff, _0x242e18, _0x2e86a8) {
          _0x58098f += _0x2435ff.length;
          if (_0x58098f > MAX_FILE_SIZE_BYTES) {
            _0x57b6ad.destroy();
            return _0x2e86a8(new Error("Stream exceeded " + MAX_FILE_SIZE_MB + "MB limit mid-download"));
          }
          _0x2e86a8(null, _0x2435ff);
        }
      });
      await pipeline(_0x12820d, _0x391c85, _0x57b6ad);
      if (fs.statSync(_0x55dd32).size === 0) {
        throw new Error("Downloaded file is empty");
      }
      return {
        filePath: _0x55dd32,
        ext: _0x2e2905,
        type: _0x245a56
      };
    } catch (_0x2edb2d) {
      try {
        fs.unlinkSync(_0x55dd32);
      } catch (_0x1277cd) {}
      throw _0x2edb2d;
    }
  }
  return null;
}
function extractAudioFromVideo(_0x3df243) {
  return new Promise((_0x13b747, _0x398aa1) => {
    const _0x5bba6b = _0x3df243.replace(path.extname(_0x3df243), ".audio.mp3");
    const _0x20db6a = ["-y", "-i", _0x3df243, "-vn", "-acodec", "libmp3lame", "-ar", "44100", "-ac", "2", "-b:a", "128k", "-t", "180", _0x5bba6b];
    execFile("ffmpeg", _0x20db6a, {
      timeout: FFMPEG_TIMEOUT_MS
    }, _0x90e3d4 => {
      if (_0x90e3d4) {
        return _0x398aa1(new Error("ffmpeg failed: " + _0x90e3d4.message));
      }
      if (!fs.existsSync(_0x5bba6b) || fs.statSync(_0x5bba6b).size === 0) {
        return _0x398aa1(new Error("ffmpeg produced an empty audio file"));
      }
      _0x13b747(_0x5bba6b);
    });
  });
}
async function recogniseWithRetry(_0x2d27a5) {
  let _0x4abad9 = null;
  for (let _0xfdee0f = 1; _0xfdee0f <= MAX_ATTEMPTS; _0xfdee0f++) {
    try {
      console.log("[shazam] Attempt " + _0xfdee0f + "/" + MAX_ATTEMPTS);
      const _0x482a65 = await Promise.race([shazam.recognise(_0x2d27a5, "en-US"), new Promise((_0x4d1cc1, _0x19c7be) => setTimeout(() => _0x19c7be(new Error("Shazam timeout")), SHAZAM_TIMEOUT_MS))]);
      if (_0x482a65?.track) {
        return _0x482a65;
      }
      _0x4abad9 = new Error("No match in Shazam response");
    } catch (_0x2bb8a2) {
      _0x4abad9 = _0x2bb8a2;
      console.warn("[shazam] Attempt " + _0xfdee0f + " failed: " + _0x2bb8a2.message);
    }
    if (_0xfdee0f < MAX_ATTEMPTS) {
      const _0x240d76 = RETRY_DELAYS_MS[_0xfdee0f - 1] ?? 6000;
      console.log("[shazam] Retrying in " + _0x240d76 / 1000 + "s...");
      await new Promise(_0x37fda0 => setTimeout(_0x37fda0, _0x240d76));
    }
  }
  throw _0x4abad9 ?? new Error("All Shazam attempts exhausted");
}
function formatResult(_0x273be8) {
  const _0x398111 = _0x273be8.sections?.find(_0x32bcbb => _0x32bcbb.type === "SONG");
  const _0x49334d = _0x273be8.title || "Unknown";
  const _0x503798 = _0x273be8.subtitle || "Unknown";
  const _0x3a61cb = _0x398111?.metadata?.find(_0x31d963 => _0x31d963.title === "Album")?.text || null;
  const _0x4dcfff = _0x398111?.metadata?.find(_0x370e34 => _0x370e34.title === "Released")?.text || null;
  const _0x513490 = _0x273be8.genres?.primary || null;
  const _0x432c8a = _0x273be8.hub?.providers?.find(_0x433b27 => _0x433b27.type === "SPOTIFY")?.actions?.[0]?.uri || null;
  const _0x236123 = ["*" + _0x49334d + "*", "*Artist:* " + _0x503798];
  if (_0x3a61cb) {
    _0x236123.push("💿*Album:* " + _0x3a61cb);
  }
  if (_0x513490) {
    _0x236123.push("*💝Genre:* " + _0x513490);
  }
  if (_0x4dcfff) {
    _0x236123.push("⏰*Year:* " + _0x4dcfff);
  }
  if (_0x432c8a) {
    _0x236123.push("\n _⛓️‍💥*Spotify:* " + _0x432c8a + "_");
  }
  return _0x236123.join("\n");
}
function cleanReason(_0x49729e) {
  const _0x1307e3 = _0x49729e?.message || String(_0x49729e);
  if (_0x1307e3.includes("too large")) {
    return _0x1307e3;
  }
  if (_0x1307e3.includes("exceeded")) {
    return _0x1307e3;
  }
  if (_0x1307e3.includes("timeout")) {
    return "Shazam timed out — try a shorter or clearer clip";
  }
  if (_0x1307e3.includes("No match")) {
    return "Song not recognized — try a clearer or longer clip";
  }
  if (_0x1307e3.includes("ffmpeg")) {
    return "Could not extract audio from video";
  }
  if (_0x1307e3.includes("empty")) {
    return "Downloaded file was empty — media may be corrupted";
  }
  if (/ENOTFOUND|ECONNRESET|network/i.test(_0x1307e3)) {
    return "Network error reaching Shazam";
  }
  if (_0x1307e3.includes("All Shazam")) {
    return "All retry attempts exhausted without a match";
  }
  return _0x1307e3.slice(0, 120);
}
module.exports = async _0x1dba0d => {
  const {
    sock: _0x4300cd,
    msg: _0x40bfed,
    jid: _0x8fd0f3,
    quoted: _0x59b80b,
    reply: _0xdc1d5d,
    prefix: _0x594f9d,
    command: _0xcccf89
  } = _0x1dba0d;
  const _0x3d2f82 = _0x40bfed.message;
  const _0x53d50b = _0x59b80b?.message || null;
  const _0x4e7237 = path.join(tmpdir(), "vanguard_shazam_" + Date.now() + ".tmp");
  let _0x269a25 = null;
  try {
    let _0x2b7687 = null;
    try {
      _0x2b7687 = await streamMediaToDisk(_0x3d2f82, _0x4e7237);
    } catch (_0x5361cc) {
      if (_0x5361cc.message.includes("too large") || _0x5361cc.message.includes("exceeded")) {
        return _0xdc1d5d("❌ " + _0x5361cc.message);
      }
      throw _0x5361cc;
    }
    if (!_0x2b7687 && _0x53d50b) {
      try {
        _0x2b7687 = await streamMediaToDisk(_0x53d50b, _0x4e7237);
      } catch (_0x1a7935) {
        if (_0x1a7935.message.includes("too large") || _0x1a7935.message.includes("exceeded")) {
          return _0xdc1d5d("❌ " + _0x1a7935.message);
        }
        throw _0x1a7935;
      }
    }
    if (!_0x2b7687) {
      return _0xdc1d5d("❌ Reply to an audio or video with " + _0x594f9d + _0xcccf89);
    }
    _0x269a25 = _0x2b7687.filePath;
    if (_0x2b7687.type === "videoMessage") {
      _0x269a25 = await extractAudioFromVideo(_0x2b7687.filePath);
    }
    const _0x42fea2 = await recogniseWithRetry(_0x269a25);
    await _0xdc1d5d(formatResult(_0x42fea2.track));
  } catch (_0x205ceb) {
    console.error("[shazam] Error:", _0x205ceb.message);
    await _0xdc1d5d("❌ " + cleanReason(_0x205ceb));
  } finally {
    if (_0x269a25 && _0x269a25 !== _0x4e7237) {
      try {
        fs.unlinkSync(_0x269a25);
      } catch (_0x2676df) {}
    }
    try {
      fs.unlinkSync(_0x4e7237);
    } catch (_0x24672b) {}
  }
};