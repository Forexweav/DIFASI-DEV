'use strict';

const fs = require("fs");
const path = require("path");
const os = require("os");
const {
  spawn
} = require("child_process");
const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const MAX_DURATION = 30;
const BUDGET_MB = 15.9;
const BUDGET_BYTES = BUDGET_MB * 1024 * 1024;
const AUDIO_BITRATE = 128000;
const PROJECT_TTL = 3600000;
const WORK_DIR = path.join(os.tmpdir(), "vg_mixaudio");
if (!fs.existsSync(WORK_DIR)) {
  fs.mkdirSync(WORK_DIR, {
    recursive: true
  });
}
const projects = new Map();
function allocateCode() {
  for (let _0x265175 = 1; _0x265175 <= 99; _0x265175++) {
    const _0x3a3865 = "VG" + String(_0x265175).padStart(2, "0");
    if (!projects.has(_0x3a3865)) {
      return _0x3a3865;
    }
  }
  return null;
}
function getUserProjects(_0x586e71) {
  return [...projects.values()].filter(_0x9cc05e => _0x9cc05e.userId === _0x586e71);
}
function cleanupProject(_0x304d69) {
  const _0x40b279 = projects.get(_0x304d69);
  if (!_0x40b279) {
    return;
  }
  if (_0x40b279.audioPath && fs.existsSync(_0x40b279.audioPath)) {
    try {
      fs.unlinkSync(_0x40b279.audioPath);
    } catch {}
  }
  if (_0x40b279.mediaPath && fs.existsSync(_0x40b279.mediaPath)) {
    try {
      fs.unlinkSync(_0x40b279.mediaPath);
    } catch {}
  }
  projects.delete(_0x304d69);
}
setInterval(() => {
  const _0x518c2e = Date.now();
  for (const [_0xd9c0cd, _0x43fad1] of projects) {
    if (_0x518c2e - _0x43fad1.updatedAt > PROJECT_TTL) {
      cleanupProject(_0xd9c0cd);
    }
  }
}, 300000).unref?.();
function runFfmpeg(_0x6cf843) {
  return new Promise((_0x4c48cb, _0xda2265) => {
    const _0x163543 = spawn("ffmpeg", _0x6cf843);
    const _0x52760e = [];
    _0x163543.stderr.on("data", _0x24be16 => _0x52760e.push(_0x24be16));
    _0x163543.on("error", _0xda2265);
    _0x163543.on("close", _0x2f52b1 => {
      if (_0x2f52b1 === 0) {
        return _0x4c48cb();
      }
      _0xda2265(new Error("ffmpeg: " + Buffer.concat(_0x52760e).toString().slice(-300)));
    });
  });
}
function getDuration(_0xd496e2) {
  return new Promise((_0x419057, _0x365809) => {
    const _0x113392 = spawn("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", _0xd496e2]);
    let _0x164aba = "";
    _0x113392.stdout.on("data", _0x2c0e7a => {
      _0x164aba += _0x2c0e7a;
    });
    _0x113392.on("error", _0x365809);
    _0x113392.on("close", () => {
      const _0x57098c = parseFloat(_0x164aba.trim());
      if (isFinite(_0x57098c) && _0x57098c > 0) {
        _0x419057(_0x57098c);
      } else {
        _0x365809(new Error("Could not read duration"));
      }
    });
  });
}
function getDimensions(_0x3f0b77) {
  return new Promise(_0x5ba262 => {
    const _0x2af349 = spawn("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=s=x:p=0", _0x3f0b77]);
    let _0x28146c = "";
    _0x2af349.stdout.on("data", _0x55a69a => {
      _0x28146c += _0x55a69a;
    });
    _0x2af349.on("close", () => {
      const _0x54f7ec = _0x28146c.trim().split("x");
      if (_0x54f7ec.length === 2) {
        _0x5ba262({
          width: parseInt(_0x54f7ec[0]),
          height: parseInt(_0x54f7ec[1])
        });
      } else {
        _0x5ba262({
          width: 1280,
          height: 720
        });
      }
    });
  });
}
function calculateTargetDimensions(_0x40dc6e, _0x297dea, _0x1b8973) {
  const _0x4af5b3 = Math.min(_0x1b8973, MAX_DURATION);
  let _0xf28c1 = 1920;
  let _0x46a95f = "1080p";
  let _0x2f2b38 = 3500000;
  if (_0x4af5b3 > 20) {
    _0x2f2b38 = 2500000;
  }
  let _0x476c48 = _0x40dc6e;
  let _0x3991b8 = _0x297dea;
  if (_0x476c48 > _0x3991b8) {
    if (_0x476c48 > _0xf28c1) {
      _0x3991b8 = Math.round(_0x3991b8 * (_0xf28c1 / _0x476c48));
      _0x476c48 = _0xf28c1;
    }
  } else if (_0x3991b8 > _0xf28c1) {
    _0x476c48 = Math.round(_0x476c48 * (_0xf28c1 / _0x3991b8));
    _0x3991b8 = _0xf28c1;
  }
  _0x476c48 = _0x476c48 - _0x476c48 % 2;
  _0x3991b8 = _0x3991b8 - _0x3991b8 % 2;
  return {
    w: _0x476c48,
    h: _0x3991b8,
    label: _0x46a95f,
    bitrate: _0x2f2b38
  };
}
function formatDur(_0x7b6771) {
  if (!_0x7b6771 || !isFinite(_0x7b6771)) {
    return "?";
  }
  const _0x41bc3f = Math.floor(_0x7b6771 / 60);
  const _0x1a15f4 = Math.floor(_0x7b6771 % 60);
  return _0x41bc3f + ":" + String(_0x1a15f4).padStart(2, "0");
}
function unwrapMessage(_0x3ba045) {
  if (!_0x3ba045) {
    return null;
  }
  if (_0x3ba045.viewOnceMessage) {
    return unwrapMessage(_0x3ba045.viewOnceMessage.message);
  }
  if (_0x3ba045.viewOnceMessageV2) {
    return unwrapMessage(_0x3ba045.viewOnceMessageV2.message);
  }
  if (_0x3ba045.ephemeralMessage) {
    return unwrapMessage(_0x3ba045.ephemeralMessage.message);
  }
  if (_0x3ba045.documentWithCaptionMessage) {
    return unwrapMessage(_0x3ba045.documentWithCaptionMessage.message);
  }
  return _0x3ba045;
}
function detectMediaType(_0x5c8521) {
  if (!_0x5c8521) {
    return null;
  }
  if (_0x5c8521.audioMessage) {
    return "audio";
  }
  if (_0x5c8521.imageMessage) {
    return "image";
  }
  if (_0x5c8521.videoMessage) {
    return "video";
  }
  if (_0x5c8521.ptvMessage) {
    return "video";
  }
  return null;
}
async function downloadMedia(_0x4a2006, _0x411bde) {
  const _0x38853a = await downloadContentFromMessage(_0x4a2006[_0x411bde + "Message"] || _0x4a2006.ptvMessage, _0x411bde);
  const _0x108eb6 = [];
  for await (const _0xb31070 of _0x38853a) {
    _0x108eb6.push(_0xb31070);
  }
  return Buffer.concat(_0x108eb6);
}
async function generateMix(_0x55dd95) {
  const _0x4c8954 = path.join(WORK_DIR, _0x55dd95.code + "_output.mp4");
  const _0x11d890 = _0x55dd95.audioInfo.duration || 60;
  const _0x3605d3 = Math.min(_0x11d890, MAX_DURATION);
  const _0x178c6b = await getDimensions(_0x55dd95.mediaPath);
  const {
    w: _0xde6085,
    h: _0x337207,
    label: _0x3732fa,
    bitrate: _0x52efe5
  } = calculateTargetDimensions(_0x178c6b.width, _0x178c6b.height, _0x3605d3);
  if (_0x55dd95.mediaInfo.type === "image") {
    const _0x4333ed = "scale=" + _0xde6085 + ":" + _0x337207;
    await runFfmpeg(["-y", "-loop", "1", "-i", _0x55dd95.mediaPath, "-i", _0x55dd95.audioPath, "-vf", _0x4333ed, "-c:v", "libx264", "-tune", "stillimage", "-b:v", String(_0x52efe5), "-c:a", "aac", "-b:a", "128k", "-pix_fmt", "yuv420p", "-t", String(MAX_DURATION), "-movflags", "+faststart", _0x4c8954]);
    const _0x4b1efe = fs.statSync(_0x4c8954).size;
    return {
      outPath: _0x4c8954,
      label: _0x3732fa,
      bitrate: _0x52efe5,
      size: _0x4b1efe,
      duration: _0x3605d3
    };
  }
  const _0x47efe7 = _0x55dd95.mediaInfo.duration || _0x11d890;
  const _0x10d6f4 = Math.min(_0x47efe7, _0x11d890, MAX_DURATION);
  try {
    await runFfmpeg(["-y", "-i", _0x55dd95.mediaPath, "-i", _0x55dd95.audioPath, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "128k", "-t", String(MAX_DURATION), "-movflags", "+faststart", _0x4c8954]);
    const _0x2ca272 = fs.statSync(_0x4c8954).size;
    if (_0x2ca272 <= BUDGET_BYTES) {
      return {
        outPath: _0x4c8954,
        label: "original",
        bitrate: 0,
        size: _0x2ca272,
        duration: _0x10d6f4,
        copied: true
      };
    }
  } catch (_0x359300) {
    console.log("[mixaudio] copy failed, re-encoding:", _0x359300.message);
  }
  const _0x329141 = "scale=" + _0xde6085 + ":" + _0x337207;
  await runFfmpeg(["-y", "-i", _0x55dd95.mediaPath, "-i", _0x55dd95.audioPath, "-map", "0:v:0", "-map", "1:a:0", "-vf", _0x329141, "-c:v", "libx264", "-b:v", String(_0x52efe5), "-c:a", "aac", "-b:a", "128k", "-pix_fmt", "yuv420p", "-t", String(MAX_DURATION), "-movflags", "+faststart", _0x4c8954]);
  const _0x23bc64 = fs.statSync(_0x4c8954).size;
  return {
    outPath: _0x4c8954,
    label: _0x3732fa,
    bitrate: _0x52efe5,
    size: _0x23bc64,
    duration: _0x10d6f4
  };
}
async function finalizeProject(_0x5e89d2, _0x3bc352, _0x3c6ba1 = false) {
  const {
    sock: _0x10e553,
    msg: _0x219742,
    jid: _0x3656a2,
    react: _0x4321a1,
    reply: _0x51e82b
  } = _0x5e89d2;
  const _0x1cb40b = _0x5e89d2.sender || _0x5e89d2.senderJid || _0x219742.key.participant || _0x219742.key.remoteJid;
  await _0x51e82b(_0x3c6ba1 ? "🔄 Retrying *" + _0x3bc352.code + "*..." : "🎬 Generating *" + _0x3bc352.code + "* (max 30s)...");
  let _0x318e0a;
  try {
    _0x318e0a = await generateMix(_0x3bc352);
  } catch (_0x533e1c) {
    console.error("[mixaudio] generate failed:", _0x533e1c.message);
    await _0x4321a1("❌");
    return _0x51e82b("❌ Generation failed: " + _0x533e1c.message + "\n\n" + ("_Send `" + (_0x5e89d2.prefix || ".") + "mixaudio " + _0x3bc352.code + "` (no reply) to retry._"));
  }
  let _0x3fe8b8 = false;
  try {
    await _0x10e553.sendMessage(_0x3656a2, {
      video: fs.readFileSync(_0x318e0a.outPath),
      mimetype: "video/mp4",
      caption: "🎬 *" + _0x3bc352.code + "* — " + _0x318e0a.label + (_0x318e0a.copied ? " (lossless)" : " @ " + Math.floor(_0x318e0a.bitrate / 1000) + "k") + "\n" + ("📦 " + (_0x318e0a.size / 1024 / 1024).toFixed(2) + " MB\n") + ("⏱️ " + formatDur(_0x318e0a.duration))
    }, {
      quoted: _0x219742
    });
    _0x3fe8b8 = true;
  } catch (_0x4efe0c) {
    console.error("[mixaudio] send failed:", _0x4efe0c.message);
  } finally {
    try {
      fs.unlinkSync(_0x318e0a.outPath);
    } catch {}
  }
  if (!_0x3fe8b8) {
    await _0x4321a1("❌");
    return _0x51e82b("❌ Send failed. Project kept alive. Send `" + (_0x5e89d2.prefix || ".") + "mixaudio " + _0x3bc352.code + "` to retry.");
  }
  cleanupProject(_0x3bc352.code);
  await _0x4321a1("✅");
  const _0x19dc63 = getUserProjects(_0x1cb40b);
  if (_0x19dc63.length > 0) {
    return _0x51e82b("📋 *Your other projects:*\n" + _0x19dc63.map(_0x25f559 => "• *" + _0x25f559.code + "*").join("\n"));
  }
}
module.exports = async _0x250855 => {
  const {
    sock: _0x3effeb,
    msg: _0x25e12e,
    jid: _0x1ad29d,
    args: _0x28b376,
    quoted: _0x39c26f,
    reply: _0x59bca8,
    react: _0x2f97b4,
    prefix: _0x78fbe9,
    command: _0x45e0f0,
    isSudo: _0x36ac8b,
    isOwner: _0x3ec3f7
  } = _0x250855;
  const _0x53c089 = _0x250855.sender || _0x250855.senderJid || _0x25e12e.key.participant || _0x25e12e.key.remoteJid;
  const _0x59c896 = _0x78fbe9 === "none" || _0x78fbe9 === "" || _0x78fbe9 == null ? "" : _0x78fbe9;
  const _0x3b13ef = "" + _0x59c896 + _0x45e0f0;
  const _0x2e6d76 = (_0x28b376[0] || "").toUpperCase();
  const _0x3bb1b6 = /^VG\d{2}$/.test(_0x2e6d76);
  if (!_0x39c26f?.message && !_0x3bb1b6) {
    const _0x341c41 = getUserProjects(_0x53c089);
    let _0x299a10 = "🎬 *MIX AUDIO*\n\n" + ("Reply to *audio* or *photo/video* with `" + _0x3b13ef + "` to start a project.\n") + "_(Output is auto-capped at 30 seconds for fast processing)_\n\n*Workflow:*\n1. Reply to audio → creates project\n" + ("2. Reply to photo/video with `" + _0x3b13ef + " VGxx` → generates final video\n\n");
    if (_0x341c41.length === 0) {
      _0x299a10 += "_No active projects._";
    } else {
      _0x299a10 += "📋 *Your Active Projects:*\n";
      for (const _0x1ad5d4 of _0x341c41) {
        const _0x5684d1 = [];
        if (_0x1ad5d4.audioPath) {
          _0x5684d1.push("🎵 Audio (" + formatDur(_0x1ad5d4.audioInfo.duration) + ")");
        }
        if (_0x1ad5d4.mediaPath) {
          _0x5684d1.push("🖼️ " + _0x1ad5d4.mediaInfo.type + (_0x1ad5d4.mediaInfo.duration ? " (" + formatDur(_0x1ad5d4.mediaInfo.duration) + ")" : ""));
        }
        _0x299a10 += "• *" + _0x1ad5d4.code + "* → " + (_0x5684d1.join(" + ") || "empty") + "\n";
      }
    }
    return _0x59bca8(_0x299a10);
  }
  if (!_0x39c26f?.message && _0x3bb1b6) {
    const _0x4aab91 = projects.get(_0x2e6d76);
    if (!_0x4aab91) {
      return _0x59bca8("❌ Project *" + _0x2e6d76 + "* not found or expired.");
    }
    if (_0x4aab91.userId !== _0x53c089 && !_0x36ac8b && !_0x3ec3f7) {
      return _0x59bca8("❌ This project belongs to someone else.");
    }
    if (_0x4aab91.audioPath && _0x4aab91.mediaPath) {
      return finalizeProject(_0x250855, _0x4aab91, true);
    }
    const _0x32ca4c = [];
    if (_0x4aab91.audioPath) {
      _0x32ca4c.push("🎵 Audio (" + formatDur(_0x4aab91.audioInfo.duration) + ")");
    }
    if (_0x4aab91.mediaPath) {
      _0x32ca4c.push("🖼️ " + _0x4aab91.mediaInfo.type + (_0x4aab91.mediaInfo.duration ? " (" + formatDur(_0x4aab91.mediaInfo.duration) + ")" : ""));
    }
    return _0x59bca8("📋 *Project " + _0x2e6d76 + "*\n\n" + ("Status: " + (_0x32ca4c.join(" + ") || "empty") + "\n\n") + ("Reply to " + (_0x4aab91.audioPath ? "a photo or video" : "an audio") + " with `" + _0x3b13ef + " " + _0x2e6d76 + "` to complete."));
  }
  if (!_0x39c26f?.message) {
    return _0x59bca8("❌ Reply to audio, photo, or video.");
  }
  await _0x2f97b4("⏳");
  try {
    const _0x5f4b8c = unwrapMessage(_0x39c26f.message);
    const _0x21aa74 = detectMediaType(_0x5f4b8c);
    if (!_0x21aa74) {
      await _0x2f97b4("❌");
      return _0x59bca8("❌ Reply to *audio*, *image*, or *video*.");
    }
    const _0x2b1920 = await downloadMedia(_0x5f4b8c, _0x21aa74);
    if (!_0x2b1920 || !_0x2b1920.length) {
      await _0x2f97b4("❌");
      return _0x59bca8("❌ Failed to download media.");
    }
    let _0x467374 = null;
    if (_0x3bb1b6) {
      _0x467374 = projects.get(_0x2e6d76);
      if (!_0x467374) {
        await _0x2f97b4("❌");
        return _0x59bca8("❌ Project *" + _0x2e6d76 + "* not found.");
      }
      if (_0x467374.userId !== _0x53c089 && !_0x36ac8b && !_0x3ec3f7) {
        await _0x2f97b4("❌");
        return _0x59bca8("❌ This project belongs to someone else.");
      }
    } else {
      const _0x4c549e = getUserProjects(_0x53c089).filter(_0x32add3 => _0x21aa74 === "audio" ? !_0x32add3.audioPath : !_0x32add3.mediaPath);
      if (_0x4c549e.length === 1) {
        _0x467374 = _0x4c549e[0];
      } else if (_0x4c549e.length > 1) {
        await _0x2f97b4("❌");
        const _0xbcb63b = _0x4c549e.map(_0x32ba58 => "• *" + _0x32ba58.code + "* → " + (_0x32ba58.audioPath ? "🎵 audio, needs " + (_0x21aa74 === "audio" ? "photo/video" : "photo/video") : "🖼️ media, needs audio")).join("\n");
        return _0x59bca8("🎬 *Which project?*\n\nReply with `" + _0x3b13ef + " VGxx`\n\n" + _0xbcb63b);
      }
    }
    if (!_0x467374) {
      const _0x164267 = allocateCode();
      if (!_0x164267) {
        await _0x2f97b4("❌");
        return _0x59bca8("❌ All 99 project slots are in use.");
      }
      const _0x38a528 = {
        audio: "mp3",
        image: "jpg",
        video: "mp4"
      }[_0x21aa74];
      const _0x4600c3 = _0x21aa74 === "audio" ? "audio" : "media";
      const _0x3696e0 = path.join(WORK_DIR, _0x164267 + "_" + _0x4600c3 + "." + _0x38a528);
      fs.writeFileSync(_0x3696e0, _0x2b1920);
      let _0x4797df = null;
      try {
        _0x4797df = await getDuration(_0x3696e0);
      } catch {}
      _0x467374 = {
        code: _0x164267,
        userId: _0x53c089,
        audioPath: _0x21aa74 === "audio" ? _0x3696e0 : null,
        audioInfo: _0x21aa74 === "audio" ? {
          duration: _0x4797df
        } : null,
        mediaPath: _0x21aa74 !== "audio" ? _0x3696e0 : null,
        mediaInfo: _0x21aa74 !== "audio" ? {
          type: _0x21aa74,
          duration: _0x4797df
        } : null,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      projects.set(_0x164267, _0x467374);
      await _0x2f97b4("✅");
      const _0x304421 = getUserProjects(_0x53c089).filter(_0x12522c => _0x12522c.code !== _0x164267);
      const _0x530a05 = _0x304421.length > 0 ? "\n\n📋 *Other projects:*\n" + _0x304421.map(_0x498e74 => "• *" + _0x498e74.code + "*").join("\n") : "";
      if (_0x21aa74 === "audio") {
        return _0x59bca8("✅ *Project " + _0x164267 + "* — Audio saved (" + formatDur(_0x4797df) + ")\n\n" + ("Reply to a *photo* or *video* with `" + _0x3b13ef + " " + _0x164267 + "` to complete." + _0x530a05));
      } else {
        return _0x59bca8("✅ *Project " + _0x164267 + "* — " + (_0x21aa74 === "image" ? "Photo" : "Video") + " saved" + (_0x4797df ? " (" + formatDur(_0x4797df) + ")" : "") + "\n\n" + ("Reply to an *audio* with `" + _0x3b13ef + " " + _0x164267 + "` to complete." + _0x530a05));
      }
    }
    if (_0x21aa74 === "audio" && _0x467374.audioPath) {
      await _0x2f97b4("❌");
      return _0x59bca8("❌ Project *" + _0x467374.code + "* already has audio.");
    }
    if (_0x21aa74 !== "audio" && _0x467374.mediaPath) {
      await _0x2f97b4("❌");
      return _0x59bca8("❌ Project *" + _0x467374.code + "* already has media.");
    }
    const _0x51d87f = {
      audio: "mp3",
      image: "jpg",
      video: "mp4"
    }[_0x21aa74];
    const _0x195f7a = _0x21aa74 === "audio" ? "audio" : "media";
    const _0x5b09f8 = path.join(WORK_DIR, _0x467374.code + "_" + _0x195f7a + "." + _0x51d87f);
    fs.writeFileSync(_0x5b09f8, _0x2b1920);
    let _0x5686f0 = null;
    try {
      _0x5686f0 = await getDuration(_0x5b09f8);
    } catch {}
    if (_0x21aa74 === "audio") {
      _0x467374.audioPath = _0x5b09f8;
      _0x467374.audioInfo = {
        duration: _0x5686f0
      };
    } else {
      _0x467374.mediaPath = _0x5b09f8;
      _0x467374.mediaInfo = {
        type: _0x21aa74,
        duration: _0x5686f0
      };
    }
    _0x467374.updatedAt = Date.now();
    if (_0x467374.audioPath && _0x467374.mediaPath) {
      return finalizeProject(_0x250855, _0x467374, false);
    }
    await _0x2f97b4("✅");
    const _0x11cf2c = getUserProjects(_0x53c089).filter(_0x46b884 => _0x46b884.code !== _0x467374.code);
    const _0x362ffb = _0x11cf2c.length > 0 ? "\n\n📋 *Other projects:*\n" + _0x11cf2c.map(_0xf1d86 => "• *" + _0xf1d86.code + "*").join("\n") : "";
    if (!_0x467374.mediaPath) {
      return _0x59bca8("✅ Audio added to *" + _0x467374.code + "*.\n\nReply to a *photo* or *video* with `" + _0x3b13ef + " " + _0x467374.code + "` to complete." + _0x362ffb);
    }
    return _0x59bca8("✅ Media added to *" + _0x467374.code + "*.\n\nReply to an *audio* with `" + _0x3b13ef + " " + _0x467374.code + "` to complete." + _0x362ffb);
  } catch (_0x4d1346) {
    console.error("[mixaudio]", _0x4d1346.message);
    await _0x2f97b4("❌");
    return _0x59bca8("❌ Error: " + _0x4d1346.message);
  }
};