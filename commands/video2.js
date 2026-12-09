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
const getYtId = _0x2b2557 => (_0x2b2557.match(/(?:youtu\.be\/|v=)([a-zA-Z0-9_-]{11})/) || [])[1];
const isYtUrl = _0x29242e => /(?:https?:\/\/)?(?:youtu\.be\/|(?:www\.|m\.)?youtube\.com\/(?:watch\?v=|v\/|embed\/|shorts\/|playlist\?list=)?)([a-zA-Z0-9_-]{11})/i.test(_0x29242e);
module.exports = async _0x5bc8c0 => {
  const {
    sock: _0xcb3cee,
    msg: _0x500cb1,
    jid: _0x2a59ce,
    args: _0x3beeda,
    reply: _0x5ded65,
    prefix: _0xca59e4,
    command: _0x5ad4fd
  } = _0x5bc8c0;
  const _0x306216 = _0xca59e4 === "none" || _0xca59e4 === "" || _0xca59e4 == null ? "" : _0xca59e4;
  const _0x45f244 = "" + _0x306216 + _0x5ad4fd;
  const _0x5313ee = _0x3beeda.join(" ").trim();
  if (!_0x5313ee) {
    return _0x5ded65("📁 *Usage:* `" + _0x45f244 + " <url or search>`\n_YouTube Link Or Video Name_");
  }
  const _0x1167b6 = config.botName || defaults.botName || "DIFASI BOT";
  let _0x4baf16 = "";
  let _0x246fc9 = "";
  let _0x495624 = "";
  if (_0x5313ee.startsWith("http://") || _0x5313ee.startsWith("https://")) {
    _0x4baf16 = _0x5313ee;
  } else {
    await _0x5ded65("🔍 *Searching YouTube...*");
    const {
      videos: _0x516877
    } = await yts(_0x5313ee);
    if (!_0x516877?.length) {
      return _0x5ded65("❌ No videos found!");
    }
    _0x4baf16 = _0x516877[0].url;
    _0x246fc9 = _0x516877[0].title;
    _0x495624 = _0x516877[0].thumbnail;
  }
  if (!isYtUrl(_0x4baf16)) {
    return _0x5ded65("❌ Invalid YouTube link!");
  }
  try {
    const _0x2f91a5 = getYtId(_0x4baf16);
    const _0x5ed1d7 = _0x495624 || (_0x2f91a5 ? "https://i.ytimg.com/vi/" + _0x2f91a5 + "/sddefault.jpg" : null);
    if (_0x5ed1d7) {
      await _0xcb3cee.sendMessage(_0x2a59ce, {
        image: {
          url: _0x5ed1d7
        },
        caption: "*" + (_0x246fc9 || _0x5313ee) + "*\n⏳ _Please wait..._"
      }, {
        quoted: _0x500cb1
      });
    } else {
      await _0x5ded65("⏳ *Please wait...*");
    }
  } catch (_0x5354cb) {
    await _0x5ded65("⏳ *Please wait...*");
  }
  let _0x5a9ee4;
  let _0x2fb62e;
  try {
    const _0x8f859 = await fetchVideoBuffer(_0x4baf16);
    _0x5a9ee4 = _0x8f859.buffer;
    _0x2fb62e = _0x8f859.info;
  } catch (_0x1c7720) {
    return _0x5ded65("❌ Download failed: All video sources are currently down. Please try again later.");
  }
  const _0x482e5c = _0x2fb62e.title || _0x246fc9 || _0x5313ee;
  const _0x469413 = _0x482e5c.replace(/[^\w\s-]/g, "").trim();
  const _0x54f178 = "*" + _0x482e5c + "*\n\n> _Powered by " + _0x1167b6 + "_ 🔥";
  try {
    console.log("[VIDEO2] Attempting fast-path direct send...");
    await _0xcb3cee.sendMessage(_0x2a59ce, {
      document: _0x5a9ee4,
      mimetype: "video/mp4",
      fileName: _0x469413 + ".mp4",
      caption: _0x54f178
    }, {
      quoted: _0x500cb1
    });
    return;
  } catch (_0x141050) {
    console.log("[VIDEO2] Fast-path failed. Falling back to FFmpeg...", _0x141050.message);
  }
  const _0x21d35e = path.join(os.tmpdir(), "vg_vid2_" + Date.now() + ".mp4");
  try {
    const _0x2cda88 = await new Promise((_0x5df8bf, _0x3aee5e) => {
      const _0x2f99c5 = Readable.from(_0x5a9ee4);
      ffmpeg(_0x2f99c5).inputFormat("mp4").videoCodec("libx264").audioCodec("aac").outputOptions(["-preset ultrafast", "-threads 2", "-crf 28", "-pix_fmt yuv420p", "-movflags +faststart", "-profile:v baseline", "-level 3.0", "-max_muxing_queue_size 1024"]).format("mp4").on("start", () => console.log("[FFMPEG] Transcoding...")).on("error", _0x435d35 => {
        if (fs.existsSync(_0x21d35e)) {
          try {
            fs.unlinkSync(_0x21d35e);
          } catch (_0x273551) {}
        }
        _0x3aee5e(new Error("FFmpeg crashed: " + _0x435d35.message));
      }).on("end", () => {
        try {
          const _0x39522a = fs.readFileSync(_0x21d35e);
          fs.unlinkSync(_0x21d35e);
          if (_0x39522a.length < 1000) {
            return _0x3aee5e(new Error("Output empty"));
          }
          _0x5df8bf(_0x39522a);
        } catch (_0x486ba5) {
          _0x3aee5e(new Error("Read failed: " + _0x486ba5.message));
        }
      }).saveToFile(_0x21d35e);
    });
    await _0xcb3cee.sendMessage(_0x2a59ce, {
      document: _0x2cda88,
      mimetype: "video/mp4",
      fileName: _0x469413 + ".mp4",
      caption: _0x54f178
    }, {
      quoted: _0x500cb1
    });
  } catch (_0x29b64) {
    console.error("[VIDEO2_PROCESS]", _0x29b64.message);
    return _0x5ded65("❌ Failed to process video.\n_Reason: " + _0x29b64.message + "_");
  }
};