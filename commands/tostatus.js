'use strict';

const fs = require("fs");
const path = require("path");
const {
  spawn,
  exec
} = require("child_process");
const {
  tmpdir
} = require("os");
const sharp = require("sharp");
const pino = require("pino");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  getAllContacts
} = require("../lib/contactsDatabase");
const STATUS_JID = "status@broadcast";
const DEFAULT_CAPTION = "_DIFASI BOT is on Fire 🔥_";
const MAX_TEXT_LENGTH = 650;
const MAX_CAPTION_LENGTH = 1000;
const MAX_AUDIO_BYTES = 16777216;
const MAX_VIDEO_FPS = 60;
const MAX_VIDEO_SEC = 29.8;
const silentLogger = pino({
  level: "silent"
});
function mediaSourceFor(_0x1728ad, _0x35d821, _0x35a810) {
  if (!_0x35d821?.message) {
    return null;
  }
  if (_0x35d821.synthetic) {
    return {
      key: _0x1728ad.key,
      message: _0x1728ad.message
    };
  }
  return {
    key: {
      remoteJid: _0x35d821.sender || _0x35a810,
      id: _0x35d821.stanzaId,
      fromMe: false
    },
    message: _0x35d821.message
  };
}
async function downloadBuffer(_0x5abcf9, _0x300671, _0x29a55e) {
  const _0x3161b8 = mediaSourceFor(_0x5abcf9, _0x300671, _0x29a55e);
  if (!_0x3161b8) {
    throw new Error("No media source");
  }
  return await downloadMediaMessage(_0x3161b8, "buffer", {}, {
    logger: silentLogger
  });
}
async function processVideo(_0xd29493) {
  const _0x5ff074 = Date.now();
  const _0x157655 = path.join(tmpdir(), "vg_ts_in_" + _0x5ff074 + ".bin");
  const _0x13d0ee = path.join(tmpdir(), "vg_ts_out_" + _0x5ff074 + ".mp4");
  try {
    fs.writeFileSync(_0x157655, _0xd29493);
    const _0x32bbd0 = "scale=1080:1920:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=" + MAX_VIDEO_FPS;
    const _0x5120dd = ["-y", "-v", "error", "-err_detect", "ignore_err", "-fflags", "+discardcorrupt", "-ec", "favor_inter", "-max_error_rate", "1.0", "-analyzeduration", "100M", "-probesize", "100M", "-i", _0x157655, "-vf", _0x32bbd0, "-t", String(MAX_VIDEO_SEC), "-c:v", "libx264", "-profile:v", "main", "-level", "4.2", "-pix_fmt", "yuv420p", "-crf", "26", "-maxrate", "2500k", "-bufsize", "5000k", "-preset", "veryfast", "-movflags", "+faststart", "-c:a", "aac", "-b:a", "128k", "-ac", "2", _0x13d0ee];
    const _0x232e5c = spawn("ffmpeg", _0x5120dd);
    const _0x37b861 = [];
    await new Promise(_0x1bcf79 => {
      _0x232e5c.stderr.on("data", _0x55ba1e => _0x37b861.push(_0x55ba1e));
      _0x232e5c.on("error", () => _0x1bcf79());
      _0x232e5c.on("close", () => _0x1bcf79());
    });
    if (!fs.existsSync(_0x13d0ee)) {
      throw new Error("ffmpeg produced no output: " + Buffer.concat(_0x37b861).toString().slice(0, 200));
    }
    const _0x5c1dcb = fs.readFileSync(_0x13d0ee);
    if (!_0x5c1dcb || _0x5c1dcb.length < 1024) {
      throw new Error("ffmpeg output empty");
    }
    return _0x5c1dcb;
  } finally {
    try {
      fs.unlinkSync(_0x157655);
    } catch (_0x2530c9) {}
    try {
      fs.unlinkSync(_0x13d0ee);
    } catch (_0x462bbe) {}
  }
}
function probeIsOpus(_0x531443) {
  return new Promise(_0x32ba23 => {
    const _0x2ac6dc = spawn("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_streams", "pipe:0"]);
    const _0x1e5906 = [];
    _0x2ac6dc.stdout.on("data", _0x225daf => _0x1e5906.push(_0x225daf));
    _0x2ac6dc.on("error", () => _0x32ba23(false));
    _0x2ac6dc.on("close", () => {
      try {
        const _0x1813fa = JSON.parse(Buffer.concat(_0x1e5906).toString());
        _0x32ba23((_0x1813fa.streams || []).some(_0x41ca73 => _0x41ca73.codec_name === "opus" && _0x41ca73.codec_type === "audio"));
      } catch {
        _0x32ba23(false);
      }
    });
    _0x2ac6dc.stdin.write(_0x531443);
    _0x2ac6dc.stdin.end();
  });
}
function toOpus(_0x299851) {
  return new Promise((_0x3af00a, _0xd7d3b) => {
    const _0x2a358b = spawn("ffmpeg", ["-v", "error", "-i", "pipe:0", "-map", "0:a:0", "-map_metadata", "-1", "-c:a", "libopus", "-ar", "48000", "-ac", "1", "-b:a", "64k", "-vbr", "on", "-compression_level", "10", "-f", "ogg", "pipe:1"]);
    const _0x4656f7 = [];
    const _0x296bd5 = [];
    _0x2a358b.stdout.on("data", _0x401ba6 => _0x4656f7.push(_0x401ba6));
    _0x2a358b.stderr.on("data", _0x512495 => _0x296bd5.push(_0x512495));
    _0x2a358b.stdin.on("error", () => {});
    _0x2a358b.on("error", _0x19e6fc => _0xd7d3b(new Error("ffmpeg spawn: " + _0x19e6fc.message)));
    _0x2a358b.on("close", _0x401270 => {
      const _0x2d7c2f = Buffer.concat(_0x4656f7);
      if (_0x401270 === 0 && _0x2d7c2f.length > 0) {
        return _0x3af00a(_0x2d7c2f);
      }
      _0xd7d3b(new Error("ffmpeg exit " + _0x401270 + ": " + Buffer.concat(_0x296bd5).toString().slice(0, 200)));
    });
    _0x2a358b.stdin.write(_0x299851);
    _0x2a358b.stdin.end();
  });
}
async function safeToOpus(_0x58a481) {
  if (await probeIsOpus(_0x58a481)) {
    return _0x58a481;
  }
  return await toOpus(_0x58a481);
}
async function stickerToImage(_0x49edf1) {
  return await sharp(_0x49edf1).resize(512, 512, {
    fit: "contain",
    background: {
      r: 0,
      g: 0,
      b: 0,
      alpha: 0
    }
  }).jpeg({
    quality: 90
  }).toBuffer();
}
async function stickerToVideo(_0x291e4d) {
  const _0xbb4a7c = Date.now();
  const _0x22f9c9 = path.join(tmpdir(), "vg_ts_stk_" + _0xbb4a7c + ".webp");
  const _0x5b580d = path.join(tmpdir(), "vg_ts_frm_" + _0xbb4a7c);
  const _0x1fc3d3 = path.join(tmpdir(), "vg_ts_stk_" + _0xbb4a7c + ".mp4");
  try {
    fs.writeFileSync(_0x22f9c9, _0x291e4d);
    fs.mkdirSync(_0x5b580d, {
      recursive: true
    });
    const _0x216295 = await sharp(_0x22f9c9, {
      animated: true
    }).metadata();
    const _0x34dfd4 = _0x216295.pages || 1;
    const _0x229e70 = Math.max(1, Math.round(1000 / (_0x216295.delay?.[0] || 100)));
    for (let _0x42cfe3 = 0; _0x42cfe3 < _0x34dfd4; _0x42cfe3++) {
      await sharp(_0x22f9c9, {
        animated: false,
        page: _0x42cfe3
      }).resize(512, 512, {
        fit: "contain",
        background: {
          r: 0,
          g: 0,
          b: 0,
          alpha: 0
        }
      }).jpeg({
        quality: 90
      }).toFile(path.join(_0x5b580d, "frame_" + String(_0x42cfe3).padStart(4, "0") + ".jpg"));
    }
    await new Promise((_0x5b8f5c, _0x34184c) => {
      exec("ffmpeg -y -framerate " + _0x229e70 + " -i \"" + _0x5b580d + "/frame_%04d.jpg\" -c:v libx264 -pix_fmt yuv420p -profile:v baseline -level 3.0 " + ("-preset fast -crf 23 -movflags +faststart \"" + _0x1fc3d3 + "\""), _0x4dedf3 => _0x4dedf3 ? _0x34184c(new Error("Sticker MP4 assembly failed: " + _0x4dedf3.message)) : _0x5b8f5c());
    });
    const _0x4861f2 = fs.readFileSync(_0x1fc3d3);
    if (!_0x4861f2 || _0x4861f2.length === 0) {
      throw new Error("Sticker video is empty");
    }
    return _0x4861f2;
  } finally {
    try {
      fs.unlinkSync(_0x22f9c9);
    } catch (_0x292751) {}
    try {
      fs.unlinkSync(_0x1fc3d3);
    } catch (_0x3963fc) {}
    try {
      if (fs.existsSync(_0x5b580d)) {
        fs.readdirSync(_0x5b580d).forEach(_0x27bcc7 => {
          try {
            fs.unlinkSync(path.join(_0x5b580d, _0x27bcc7));
          } catch (_0x1b4667) {}
        });
        fs.rmdirSync(_0x5b580d);
      }
    } catch (_0x570ec1) {}
  }
}
function buildStatusJids(_0x449ed1) {
  const _0x57d666 = getAllContacts() || [];
  let _0x3b2c5d = _0x57d666.map(_0x534e46 => _0x534e46.jid).filter(_0x1e209b => typeof _0x1e209b === "string" && /^\d+@s\.whatsapp\.net$/.test(_0x1e209b));
  const _0x216610 = _0x449ed1.user?.id?.replace(/:.*@/, "@") || _0x449ed1.user?.id;
  if (_0x216610) {
    _0x3b2c5d = _0x3b2c5d.filter(_0x46deb6 => _0x46deb6 !== _0x216610);
  }
  return _0x3b2c5d;
}
module.exports = async _0x3123dd => {
  const {
    reply: _0x5e08ec,
    sock: _0x5d1544,
    msg: _0xb8933,
    jid: _0x5bf26c,
    quoted: _0x2ae82b,
    args: _0x3e0b49,
    isSudo: _0x107c7f,
    prefix: _0x2789a5,
    command: _0x5e48d7
  } = _0x3123dd;
  if (!_0x107c7f) {
    return _0x5e08ec("❌ Only sudo/owner can use this command!");
  }
  const _0x36ceba = _0x3e0b49.join(" ").trim();
  const _0x1a4814 = _0x2ae82b?.message || null;
  const _0x4bcf84 = !!_0x2ae82b?.synthetic;
  const _0x9c2f = !!_0x1a4814 && Object.keys(_0x1a4814).length > 0;
  if (!_0x36ceba && !_0x9c2f) {
    return _0x5e08ec("📱 *Status Usage*\n\n" + ("• " + (_0x2789a5 + _0x5e48d7) + " Hello world\n") + ("• Reply to image/video/audio/sticker + " + (_0x2789a5 + _0x5e48d7) + " [caption]\n") + ("• Attach media with caption " + (_0x2789a5 + _0x5e48d7) + " [caption]\n") + ("• " + (_0x2789a5 + _0x5e48d7) + " (no caption) → default message\n\n") + "Your status goes to all synced contacts.");
  }
  const _0x108a01 = buildStatusJids(_0x5d1544);
  if (_0x108a01.length === 0) {
    return _0x5e08ec("❌ No contacts synced yet. The bot will collect them over time.");
  }
  const _0x41d196 = {
    broadcast: true,
    statusJidList: _0x108a01
  };
  try {
    await _0x5e08ec("⏳ Posting to status...");
    if (!_0x9c2f) {
      const _0x412794 = (_0x36ceba || DEFAULT_CAPTION).slice(0, MAX_TEXT_LENGTH);
      await _0x5d1544.sendMessage(STATUS_JID, {
        text: _0x412794
      }, _0x41d196);
      return _0x5e08ec("✅ Text status posted to " + _0x108a01.length + " contacts!");
    }
    const _0x18bb7b = Object.keys(_0x1a4814)[0] || "";
    if (_0x18bb7b === "stickerMessage") {
      const _0x4a4eb9 = !!_0x1a4814.stickerMessage?.isAnimated;
      const _0x3f9993 = await downloadBuffer(_0xb8933, _0x2ae82b, _0x5bf26c);
      const _0x368f7a = (_0x36ceba || DEFAULT_CAPTION).slice(0, MAX_CAPTION_LENGTH);
      if (!_0x4a4eb9) {
        const _0x5d3fa9 = await stickerToImage(_0x3f9993);
        await _0x5d1544.sendMessage(STATUS_JID, {
          image: _0x5d3fa9,
          caption: _0x368f7a
        }, _0x41d196);
        return _0x5e08ec("✅ Sticker converted to image & posted!");
      }
      const _0x477325 = await stickerToVideo(_0x3f9993);
      await _0x5d1544.sendMessage(STATUS_JID, {
        video: _0x477325,
        caption: _0x368f7a,
        mimetype: "video/mp4"
      }, _0x41d196);
      return _0x5e08ec("✅ Animated sticker converted to video & posted!");
    }
    if (/image/i.test(_0x18bb7b)) {
      const _0x35327a = await downloadBuffer(_0xb8933, _0x2ae82b, _0x5bf26c);
      const _0x39c173 = !_0x4bcf84 && _0x1a4814.imageMessage?.caption || "";
      const _0x15c94f = (_0x36ceba || _0x39c173 || DEFAULT_CAPTION).slice(0, MAX_CAPTION_LENGTH);
      await _0x5d1544.sendMessage(STATUS_JID, {
        image: _0x35327a,
        caption: _0x15c94f
      }, _0x41d196);
      return _0x5e08ec("✅ Image status posted!");
    }
    if (/video/i.test(_0x18bb7b)) {
      const _0x46eb70 = await downloadBuffer(_0xb8933, _0x2ae82b, _0x5bf26c);
      let _0x5a4d80;
      try {
        _0x5a4d80 = await processVideo(_0x46eb70);
      } catch (_0xb275e2) {
        console.error("[TOSTATUS] Video processing failed:", _0xb275e2.message);
        return _0x5e08ec("❌ Video processing failed.\n_Ensure ffmpeg with libx264 is installed._\n" + ("Error: " + _0xb275e2.message));
      }
      const _0x1251d5 = !_0x4bcf84 && _0x1a4814.videoMessage?.caption || "";
      const _0x2524fa = (_0x36ceba || _0x1251d5 || DEFAULT_CAPTION).slice(0, MAX_CAPTION_LENGTH);
      await _0x5d1544.sendMessage(STATUS_JID, {
        video: _0x5a4d80,
        caption: _0x2524fa,
        mimetype: "video/mp4"
      }, _0x41d196);
      return _0x5e08ec("✅ Video status posted!");
    }
    if (/audio|voice|ptt/i.test(_0x18bb7b)) {
      const _0x25920f = await downloadBuffer(_0xb8933, _0x2ae82b, _0x5bf26c);
      if (_0x25920f.length > MAX_AUDIO_BYTES) {
        return _0x5e08ec("❌ Audio too large (" + (_0x25920f.length / 1024 / 1024).toFixed(1) + " MB). " + ("Max allowed is " + MAX_AUDIO_BYTES / 1024 / 1024 + " MB."));
      }
      let _0x1c4325;
      try {
        _0x1c4325 = await safeToOpus(_0x25920f);
      } catch (_0x105998) {
        console.error("[TOSTATUS] Audio conversion failed:", _0x105998.message);
        return _0x5e08ec("❌ Audio conversion failed.\n_Ensure ffmpeg is installed with libopus support._\n" + ("Error: " + _0x105998.message));
      }
      if (_0x1c4325.length === 0) {
        return _0x5e08ec("❌ Encoded audio buffer is empty — source may be silent or corrupt.");
      }
      await _0x5d1544.sendMessage(STATUS_JID, {
        audio: _0x1c4325,
        mimetype: "audio/ogg; codecs=opus",
        ptt: true
      }, _0x41d196);
      return _0x5e08ec("✅ Voice status posted!");
    }
    if (_0x18bb7b === "conversation" || _0x18bb7b === "extendedTextMessage") {
      const _0x549eaf = _0x1a4814.conversation || _0x1a4814.extendedTextMessage?.text || "";
      const _0x31257e = (_0x36ceba || _0x549eaf).slice(0, MAX_TEXT_LENGTH);
      if (!_0x31257e) {
        return _0x5e08ec("❌ Quoted text is empty and no caption was provided.");
      }
      await _0x5d1544.sendMessage(STATUS_JID, {
        text: _0x31257e
      }, _0x41d196);
      return _0x5e08ec("✅ Text status posted to " + _0x108a01.length + " contacts!");
    }
    const _0x53cf03 = await downloadBuffer(_0xb8933, _0x2ae82b, _0x5bf26c);
    if (_0x53cf03 && _0x53cf03.length) {
      const _0x328dba = (_0x36ceba || DEFAULT_CAPTION).slice(0, MAX_CAPTION_LENGTH);
      await _0x5d1544.sendMessage(STATUS_JID, {
        document: _0x53cf03,
        mimetype: "application/octet-stream",
        fileName: "status",
        caption: _0x328dba
      }, _0x41d196);
      return _0x5e08ec("✅ Media posted as document status.");
    }
    return _0x5e08ec("❌ Unsupported media type for status.");
  } catch (_0x49a436) {
    console.error("tostatus error:", _0x49a436);
    return _0x5e08ec("❌ Failed to post status: " + (_0x49a436.message || _0x49a436));
  }
};