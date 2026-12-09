const yts = require("yt-search");
const config = require("../config");
const defaults = require("../defaults");
const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = process.env.FFMPEG_PATH || "ffmpeg";
const fs = require("fs");
const path = require("path");
const os = require("os");
const {
  Readable
} = require("stream");
const {
  fetchVideoBuffer
} = require("../lib/videoDownloader");
ffmpeg.setFfmpegPath(ffmpegPath);
const getYtId = _0x55c88b => (_0x55c88b.match(/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1];
const isYtUrl = _0x1aff73 => /(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?v=|v\/|embed\/|shorts\/|playlist\?list=)?)([a-zA-Z0-9_-]{11})/i.test(_0x1aff73);
module.exports = async _0x1c89a9 => {
  const {
    sock: _0x30cd96,
    msg: _0x28baf2,
    jid: _0x75009a,
    args: _0x4193e9,
    reply: _0x4f4a66,
    prefix: _0x5e2ac1,
    command: _0x1f3c0b
  } = _0x1c89a9;
  const _0x34ae02 = _0x5e2ac1 === "none" || _0x5e2ac1 === "" || _0x5e2ac1 == null ? "" : _0x5e2ac1;
  const _0x151d1b = "" + _0x34ae02 + _0x1f3c0b;
  const _0x437d72 = _0x4193e9.join(" ").trim();
  if (!_0x437d72) {
    return _0x4f4a66("🎬 *Usage:* `" + _0x151d1b + " <url or search>`\n_YouTube Link Or Video Name_");
  }
  const _0x1f9f34 = config.botName || defaults.botName || "DIFASI BOT";
  let _0x591d0c = "";
  let _0x376b13 = "";
  let _0x38e958 = "";
  if (_0x437d72.startsWith("http://") || _0x437d72.startsWith("https://")) {
    _0x591d0c = _0x437d72;
  } else {
    await _0x4f4a66("🔍 *Searching YouTube...*");
    const {
      videos: _0x263baf
    } = await yts(_0x437d72);
    if (!_0x263baf?.length) {
      return _0x4f4a66("❌ No videos found!");
    }
    _0x591d0c = _0x263baf[0].url;
    _0x376b13 = _0x263baf[0].title;
    _0x38e958 = _0x263baf[0].thumbnail;
  }
  if (!isYtUrl(_0x591d0c)) {
    return _0x4f4a66("❌ Invalid YouTube link!");
  }
  try {
    const _0x234f5c = getYtId(_0x591d0c);
    const _0x162e12 = _0x38e958 || (_0x234f5c ? "https://i.ytimg.com/vi/" + _0x234f5c + "/sddefault.jpg" : null);
    if (_0x162e12) {
      await _0x30cd96.sendMessage(_0x75009a, {
        image: {
          url: _0x162e12
        },
        caption: "*" + (_0x376b13 || _0x437d72) + "*\n⏳ _Please wait..._"
      }, {
        quoted: _0x28baf2
      });
    } else {
      await _0x4f4a66("⏳ *Please wait...*");
    }
  } catch (_0x5077a9) {
    await _0x4f4a66("⏳ *Please wait...*");
  }
  let _0x19971c;
  let _0x5b7b85;
  try {
    const _0x3e6699 = await fetchVideoBuffer(_0x591d0c);
    _0x19971c = _0x3e6699.buffer;
    _0x5b7b85 = _0x3e6699.info;
  } catch (_0x276b0b) {
    return _0x4f4a66("❌ Download failed: All video sources are currently down. Please try again later.");
  }
  const _0x17084e = _0x5b7b85.title || _0x376b13 || _0x437d72;
  const _0x42e160 = _0x17084e.replace(/[^\w\s-]/g, "").trim();
  const _0x2e3167 = "*" + _0x17084e + "*\n\n> _Powered by " + _0x1f9f34 + "_ 🔥";
  try {
    console.log("[VIDEO] Attempting fast-path direct send...");
    await _0x30cd96.sendMessage(_0x75009a, {
      video: _0x19971c,
      mimetype: "video/mp4",
      fileName: _0x42e160 + ".mp4",
      caption: _0x2e3167
    }, {
      quoted: _0x28baf2
    });
    return;
  } catch (_0x28437f) {
    console.log("[VIDEO] Fast-path failed. Falling back to FFmpeg...", _0x28437f.message);
  }
  const _0xfb7f52 = path.join(os.tmpdir(), "vg_vid_" + Date.now() + ".mp4");
  try {
    const _0x3b4b34 = await new Promise((_0xcc593, _0x41af66) => {
      const _0x18811b = Readable.from(_0x19971c);
      ffmpeg(_0x18811b).inputFormat("mp4").videoCodec("libx264").audioCodec("aac").outputOptions(["-preset ultrafast", "-threads 2", "-crf 28", "-pix_fmt yuv420p", "-movflags +faststart", "-profile:v baseline", "-level 3.0", "-max_muxing_queue_size 1024"]).format("mp4").on("start", () => console.log("[FFMPEG] Transcoding...")).on("error", _0x1ed663 => {
        if (fs.existsSync(_0xfb7f52)) {
          try {
            fs.unlinkSync(_0xfb7f52);
          } catch (_0x3266a7) {}
        }
        _0x41af66(new Error("FFmpeg crashed: " + _0x1ed663.message));
      }).on("end", () => {
        try {
          const _0x2e5507 = fs.readFileSync(_0xfb7f52);
          fs.unlinkSync(_0xfb7f52);
          if (_0x2e5507.length < 1000) {
            return _0x41af66(new Error("Output empty"));
          }
          _0xcc593(_0x2e5507);
        } catch (_0x53a0ec) {
          _0x41af66(new Error("Read failed: " + _0x53a0ec.message));
        }
      }).saveToFile(_0xfb7f52);
    });
    await _0x30cd96.sendMessage(_0x75009a, {
      video: _0x3b4b34,
      mimetype: "video/mp4",
      fileName: _0x42e160 + ".mp4",
      caption: _0x2e3167
    }, {
      quoted: _0x28baf2
    });
  } catch (_0x3c603a) {
    console.error("[VIDEO_PROCESS]", _0x3c603a.message);
    return _0x4f4a66("❌ Failed to process video.\n_Reason: " + _0x3c603a.message + "_");
  }
};