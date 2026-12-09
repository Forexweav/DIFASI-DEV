'use strict';

const axios = require("axios");
const {
  generateWAMessageFromContent,
  prepareWAMessageMedia,
  jidNormalizedUser
} = require("@whiskeysockets/baileys");
const {
  spawn
} = require("child_process");
const fs = require("fs");
const fspath = require("path");
const {
  tmpdir
} = require("os");
const STATUS_BG = 4280193279;
const MAX_VIDEO_FPS = 60;
const MAX_VIDEO_SEC = 29.8;
const TIKTOK_REGEX = /https?:\/\/(?:(?:www|vm|vt|m)\.)?tiktok\.com\/[^\s]+/i;
const API_TIMEOUT = 20000;
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  Accept: "application/json, text/plain, */*"
};
const PROVIDERS = [{
  name: "EliteProTech",
  async getInfo(_0x39edfd, _0x6b107d) {
    const {
      data: _0x1de14c
    } = await axios.get("https://eliteprotech-apis.zone.id/download/tiktok?url=" + encodeURIComponent(_0x39edfd), {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x6b107d
    });
    if (_0x1de14c && _0x1de14c.success && _0x1de14c.video) {
      return {
        videoUrl: _0x1de14c.video,
        title: _0x1de14c.title || "TikTok Video"
      };
    }
    throw new Error("fail");
  }
}, {
  name: "NexRay",
  async getInfo(_0x4a8406, _0x365e16) {
    const {
      data: _0x179edd
    } = await axios.get("https://api.nexray.eu.cc/downloader/tiktok?url=" + encodeURIComponent(_0x4a8406), {
      timeout: API_TIMEOUT,
      headers: HEADERS,
      signal: _0x365e16
    });
    if (_0x179edd && _0x179edd.status === true && _0x179edd.result && _0x179edd.result.data) {
      return {
        videoUrl: _0x179edd.result.data,
        title: _0x179edd.result.title || "TikTok Video"
      };
    }
    throw new Error("fail");
  }
}];
function raceFirstSuccess(_0x2a5cad) {
  return new Promise((_0x513242, _0x471725) => {
    let _0x1c6389 = false;
    let _0xf3e09a = 0;
    _0x2a5cad.forEach(_0x352f5b => {
      Promise.resolve(_0x352f5b).then(_0x24349e => {
        if (!_0x1c6389) {
          _0x1c6389 = true;
          _0x513242(_0x24349e);
        }
      }).catch(() => {
        _0xf3e09a++;
        if (!_0x1c6389 && _0xf3e09a === _0x2a5cad.length) {
          _0x471725(new Error("ALL_FAILED"));
        }
      });
    });
  });
}
async function raceProviders(_0x10dbf4) {
  const _0x39c9cf = PROVIDERS.map(() => new AbortController());
  const _0x5bac1a = PROVIDERS.map((_0x58252e, _0x1add7f) => _0x58252e.getInfo(_0x10dbf4, _0x39c9cf[_0x1add7f].signal).then(_0x52242a => ({
    info: _0x52242a,
    index: _0x1add7f
  })));
  try {
    const _0x4073ec = await raceFirstSuccess(_0x5bac1a);
    _0x39c9cf.forEach((_0x424406, _0xc279a0) => {
      if (_0xc279a0 !== _0x4073ec.index) {
        _0x424406.abort();
      }
    });
    return _0x4073ec.info;
  } catch (_0xfb142) {
    throw new Error("All TikTok APIs failed.");
  }
}
function probeVideo(_0x522305) {
  return new Promise(_0x4e2db3 => {
    const _0x5dee8b = spawn("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_streams", "-show_format", _0x522305]);
    const _0x2e2b44 = [];
    _0x5dee8b.stdout.on("data", _0x43a639 => _0x2e2b44.push(_0x43a639));
    _0x5dee8b.on("error", () => _0x4e2db3(null));
    _0x5dee8b.on("close", () => {
      try {
        const _0x5ec6a7 = JSON.parse(Buffer.concat(_0x2e2b44).toString());
        const _0xa86b84 = (_0x5ec6a7.streams || []).find(_0x45f726 => _0x45f726.codec_type === "video");
        if (!_0xa86b84) {
          return _0x4e2db3(null);
        }
        const [_0x301a34, _0x59a4c1] = (_0xa86b84.avg_frame_rate || _0xa86b84.r_frame_rate || "0/1").split("/").map(Number);
        const _0x5261a0 = _0x59a4c1 ? _0x301a34 / _0x59a4c1 : 0;
        _0x4e2db3({
          width: Number(_0xa86b84.width) || 0,
          height: Number(_0xa86b84.height) || 0,
          fps: Number.isFinite(_0x5261a0) ? Number(_0x5261a0.toFixed(2)) : 0,
          duration: Number(_0xa86b84.duration) || Number(_0x5ec6a7.format?.duration) || 0
        });
      } catch {
        _0x4e2db3(null);
      }
    });
  });
}
async function processVideoForStatus(_0x5e5b4b) {
  const _0x11dcb6 = Date.now();
  const _0x1d6875 = fspath.join(tmpdir(), "vg_tiktok_in_" + _0x11dcb6 + ".bin");
  const _0x950caf = fspath.join(tmpdir(), "vg_tiktok_out_" + _0x11dcb6 + ".mp4");
  try {
    fs.writeFileSync(_0x1d6875, _0x5e5b4b);
    const _0x357170 = await probeVideo(_0x1d6875);
    if (_0x357170) {
      console.log("[TIKGSTATUS] Video in: " + _0x357170.width + "x" + _0x357170.height + " @ " + _0x357170.fps + " fps, " + _0x357170.duration.toFixed(2) + "s");
    }
    const _0x101682 = "scale=1080:1920:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=" + MAX_VIDEO_FPS;
    const _0x538215 = ["-y", "-v", "error", "-err_detect", "ignore_err", "-fflags", "+discardcorrupt", "-ec", "favor_inter", "-max_error_rate", "1.0", "-analyzeduration", "100M", "-probesize", "100M", "-i", _0x1d6875, "-vf", _0x101682, "-t", String(MAX_VIDEO_SEC), "-c:v", "libx264", "-profile:v", "main", "-level", "4.2", "-pix_fmt", "yuv420p", "-crf", "26", "-maxrate", "2500k", "-bufsize", "5000k", "-preset", "veryfast", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "128k", "-ac", "2", _0x950caf];
    const _0x3002a9 = spawn("ffmpeg", _0x538215);
    const _0xffdb40 = [];
    await new Promise(_0x249a65 => {
      _0x3002a9.stderr.on("data", _0x3679ad => _0xffdb40.push(_0x3679ad));
      _0x3002a9.on("error", () => _0x249a65());
      _0x3002a9.on("close", () => _0x249a65());
    });
    if (!fs.existsSync(_0x950caf)) {
      throw new Error("ffmpeg produced no output file");
    }
    const _0x40a585 = fs.readFileSync(_0x950caf);
    if (!_0x40a585 || _0x40a585.length < 1024) {
      throw new Error("ffmpeg output is empty");
    }
    console.log("[TIKGSTATUS] Video out: " + (_0x40a585.length / 1024 / 1024).toFixed(2) + " MB");
    return _0x40a585;
  } finally {
    try {
      fs.unlinkSync(_0x1d6875);
    } catch (_0x54658a) {}
    try {
      fs.unlinkSync(_0x950caf);
    } catch (_0x47c854) {}
  }
}
async function sendGroupStatus(_0x48f032, _0x36008b, {
  text = "",
  mediaBuffer = null,
  mime = "",
  colorArgb = STATUS_BG
}) {
  const _0xa18d5d = jidNormalizedUser(_0x48f032.user?.id);
  const _0x49a5d6 = {
    forwardingScore: 0,
    featureEligibilities: {
      canBeReshared: true,
      canReceiveMultiReact: true
    },
    pairedMediaType: 0,
    statusSourceType: 4,
    statusAttributions: [{
      type: 10
    }],
    isGroupStatus: true,
    statusAudienceMetadata: {
      audienceType: 1,
      listEmoji: "",
      listName: "Story Bot"
    }
  };
  let _0x15168f = {};
  let _0x21d1fc = "";
  if (mime.startsWith("video") || mime.includes("mp4")) {
    _0x15168f = {
      video: mediaBuffer,
      mimetype: "video/mp4",
      caption: text
    };
    _0x21d1fc = "videoMessage";
  } else {
    _0x15168f = {
      image: mediaBuffer,
      mimetype: mime || "image/jpeg",
      caption: text
    };
    _0x21d1fc = "imageMessage";
  }
  const _0x22a3ca = await prepareWAMessageMedia(_0x15168f, {
    upload: _0x48f032.waUploadToServer
  });
  _0x22a3ca[_0x21d1fc].contextInfo = _0x49a5d6;
  const _0x2fe6a5 = {
    groupStatusMessageV2: {
      message: _0x22a3ca
    }
  };
  const _0x3c6c95 = generateWAMessageFromContent(_0x36008b, _0x2fe6a5, {
    userJid: _0xa18d5d
  });
  await _0x48f032.relayMessage(_0x36008b, _0x3c6c95.message, {
    messageId: _0x3c6c95.key.id
  });
}
function displayPrefix(_0x9cb313) {
  if (_0x9cb313 === "none" || _0x9cb313 === "" || _0x9cb313 == null) {
    return "";
  } else {
    return _0x9cb313;
  }
}
module.exports = async _0x4433ba => {
  const {
    sock: _0x424e19,
    msg: _0x226a28,
    jid: _0x4089cd,
    fromGroup: _0x51d56b,
    reply: _0x364fb0,
    react: _0x5e116f,
    args: _0x1eef79,
    prefix: _0x3032d9,
    command: _0x536cf1
  } = _0x4433ba;
  const _0x57d70e = displayPrefix(_0x3032d9);
  const _0x4f8d94 = "" + _0x57d70e + _0x536cf1;
  let _0x1741ee = _0x4089cd;
  let _0x5180a4 = "";
  let _0x22232b = "";
  const _0x3925c6 = _0x1eef79.findIndex(_0x1e2c86 => TIKTOK_REGEX.test(_0x1e2c86));
  if (_0x3925c6 === -1) {
    return _0x364fb0("🎬 *TikTok to Group Status*\n\n" + ("Usage: `" + _0x4f8d94 + " <tiktok_url> [groupJid] [caption]`\n\n") + ("Example:\n`" + _0x4f8d94 + " https://vt.tiktok.com/ZSVdvDuGn/ Hello!`"));
  }
  _0x22232b = _0x1eef79[_0x3925c6];
  const _0x3d657d = _0x1eef79.findIndex(_0x7d07d0 => /^\d{10,}@g\.us$/.test(_0x7d07d0));
  if (_0x3d657d !== -1) {
    _0x1741ee = _0x1eef79[_0x3d657d];
  }
  _0x5180a4 = _0x1eef79.filter((_0x38732e, _0x413790) => _0x413790 !== _0x3925c6 && _0x413790 !== _0x3d657d).join(" ").trim();
  if (!_0x1741ee.endsWith("@g.us")) {
    return _0x364fb0("❌ A valid group JID is required.\n\n• `" + _0x4f8d94 + " <url> [groupJid] [caption]`");
  }
  await _0x5e116f("⏳");
  let _0x487d01;
  try {
    console.log("[TIKGSTATUS] Fetching: " + _0x22232b);
    const _0xdd278e = await raceProviders(_0x22232b);
    if (!_0x5180a4 && _0xdd278e.title) {
      _0x5180a4 = _0xdd278e.title;
    }
    console.log("[TIKGSTATUS] Downloading video buffer...");
    const _0xce4b30 = await axios.get(_0xdd278e.videoUrl, {
      responseType: "arraybuffer",
      timeout: 30000
    });
    _0x487d01 = Buffer.from(_0xce4b30.data);
  } catch (_0x3ec590) {
    await _0x5e116f("❌");
    return _0x364fb0("❌ Failed to download TikTok video.\n_" + _0x3ec590.message + "_");
  }
  try {
    _0x487d01 = await processVideoForStatus(_0x487d01);
  } catch (_0x107b0c) {
    await _0x5e116f("❌");
    return _0x364fb0("❌ Failed to process video for status.\n_" + _0x107b0c.message + "_");
  }
  try {
    await sendGroupStatus(_0x424e19, _0x1741ee, {
      text: _0x5180a4,
      mediaBuffer: _0x487d01,
      mime: "video/mp4"
    });
    await _0x5e116f("✅");
    setTimeout(() => _0x424e19.sendMessage(_0x4089cd, {
      react: {
        text: "",
        key: _0x226a28.key
      }
    }).catch(() => {}), 3000);
    return _0x364fb0("✅ TikTok posted to Group Status successfully.");
  } catch (_0x5a073e) {
    await _0x5e116f("❌");
    return _0x364fb0("❌ Failed to post status: " + _0x5a073e.message);
  }
};