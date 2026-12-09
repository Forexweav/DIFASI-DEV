'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  spawn,
  exec
} = require("child_process");
const fs = require("fs");
const fspath = require("path");
const {
  tmpdir
} = require("os");
const sharp = require("sharp");
const STATUS_BG = "#1E90FF";
const MAX_AUDIO_BYTES = 16777216;
function probeIsOpus(_0x51b1a9) {
  return new Promise(_0x428c17 => {
    const _0x4f3bbb = spawn("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_streams", "pipe:0"]);
    const _0x1adccf = [];
    _0x4f3bbb.stdout.on("data", _0x486f1f => _0x1adccf.push(_0x486f1f));
    _0x4f3bbb.on("error", () => _0x428c17(false));
    _0x4f3bbb.on("close", () => {
      try {
        const _0x1e6231 = JSON.parse(Buffer.concat(_0x1adccf).toString());
        _0x428c17((_0x1e6231.streams || []).some(_0x59dad7 => _0x59dad7.codec_name === "opus" && _0x59dad7.codec_type === "audio"));
      } catch {
        _0x428c17(false);
      }
    });
    _0x4f3bbb.stdin.write(_0x51b1a9);
    _0x4f3bbb.stdin.end();
  });
}
function toOpus(_0x1b09d7) {
  return new Promise((_0x43239d, _0xd8586b) => {
    const _0x5dad7c = spawn("ffmpeg", ["-v", "error", "-i", "pipe:0", "-map", "0:a:0", "-map_metadata", "-1", "-c:a", "libopus", "-ar", "48000", "-ac", "1", "-b:a", "64k", "-vbr", "on", "-compression_level", "10", "-af", "aresample=resampler=swr", "-f", "ogg", "pipe:1"]);
    const _0x48e40c = [];
    const _0x3646ec = [];
    _0x5dad7c.stdout.on("data", _0x191fb1 => _0x48e40c.push(_0x191fb1));
    _0x5dad7c.stderr.on("data", _0x468cea => _0x3646ec.push(_0x468cea));
    _0x5dad7c.stdin.on("error", () => {});
    _0x5dad7c.on("error", _0x5bece1 => _0xd8586b(new Error("ffmpeg spawn: " + _0x5bece1.message)));
    _0x5dad7c.on("close", _0x2f4e01 => {
      const _0x1da520 = Buffer.concat(_0x48e40c);
      if (_0x2f4e01 === 0 && _0x1da520.length > 0) {
        return _0x43239d(_0x1da520);
      }
      _0xd8586b(new Error("ffmpeg exit " + _0x2f4e01 + ": " + Buffer.concat(_0x3646ec).toString().slice(0, 400)));
    });
    _0x5dad7c.stdin.write(_0x1b09d7);
    _0x5dad7c.stdin.end();
  });
}
async function safeToOpus(_0x270c64) {
  if (await probeIsOpus(_0x270c64)) {
    console.log("[GSTATUS] Audio already OGG/Opus — skipping re-encode");
    return _0x270c64;
  }
  try {
    return await toOpus(_0x270c64);
  } catch (_0x367f4e) {
    console.warn("[GSTATUS] Primary encode failed, trying safe-mode:", _0x367f4e.message);
    const _0x4a209f = await new Promise((_0x2c77c9, _0xcd3d99) => {
      const _0x2ed579 = spawn("ffmpeg", ["-v", "error", "-i", "pipe:0", "-map", "0:a:0", "-map_metadata", "-1", "-acodec", "pcm_s16le", "-ar", "48000", "-ac", "1", "-f", "wav", "pipe:1"]);
      const _0xf1acad = [];
      _0x2ed579.stdout.on("data", _0x17fe5f => _0xf1acad.push(_0x17fe5f));
      _0x2ed579.stderr.on("data", () => {});
      _0x2ed579.stdin.on("error", () => {});
      _0x2ed579.on("error", _0xcd3d99);
      _0x2ed579.on("close", _0x48b4ba => {
        const _0x20138e = Buffer.concat(_0xf1acad);
        if (_0x48b4ba === 0 && _0x20138e.length > 0) {
          return _0x2c77c9(_0x20138e);
        }
        _0xcd3d99(new Error("Safe-mode PCM decode failed"));
      });
      _0x2ed579.stdin.write(_0x270c64);
      _0x2ed579.stdin.end();
    });
    console.log("[TOGSTATUS] Safe-mode PCM: " + _0x4a209f.length + " bytes — re-encoding to Opus");
    return await new Promise((_0x403d42, _0x758b7e) => {
      const _0x33e518 = spawn("ffmpeg", ["-v", "error", "-f", "wav", "-i", "pipe:0", "-map_metadata", "-1", "-c:a", "libopus", "-ar", "48000", "-ac", "1", "-b:a", "64k", "-vbr", "on", "-compression_level", "10", "-f", "ogg", "pipe:1"]);
      const _0x224fdc = [];
      const _0x1be63f = [];
      _0x33e518.stdout.on("data", _0x1b6f3f => _0x224fdc.push(_0x1b6f3f));
      _0x33e518.stderr.on("data", _0xafa80a => _0x1be63f.push(_0xafa80a));
      _0x33e518.stdin.on("error", () => {});
      _0x33e518.on("error", _0x758b7e);
      _0x33e518.on("close", _0x50cf2d => {
        const _0x30af49 = Buffer.concat(_0x224fdc);
        if (_0x50cf2d === 0 && _0x30af49.length > 0) {
          return _0x403d42(_0x30af49);
        }
        _0x758b7e(new Error("Safe-mode Opus encode failed (" + _0x50cf2d + "): " + Buffer.concat(_0x1be63f).toString().slice(0, 300)));
      });
      _0x33e518.stdin.write(_0x4a209f);
      _0x33e518.stdin.end();
    });
  }
}
async function stickerToImage(_0x74982e) {
  const _0x2de086 = await sharp(_0x74982e).resize(512, 512, {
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
  if (!_0x2de086 || _0x2de086.length === 0) {
    throw new Error("sharp produced empty JPEG buffer");
  }
  return _0x2de086;
}
async function stickerToVideo(_0x4d833e) {
  const _0x30c382 = Date.now();
  const _0x5cfa5d = fspath.join(tmpdir(), "vg_sticker_" + _0x30c382 + ".webp");
  const _0x127b4c = fspath.join(tmpdir(), "vg_frames_" + _0x30c382);
  const _0x155159 = fspath.join(tmpdir(), "vg_video_" + _0x30c382 + ".mp4");
  try {
    fs.writeFileSync(_0x5cfa5d, _0x4d833e);
    fs.mkdirSync(_0x127b4c, {
      recursive: true
    });
    const _0x29ee7b = await sharp(_0x5cfa5d, {
      animated: true
    }).metadata();
    const _0x35a98a = _0x29ee7b.pages || 1;
    const _0x277e99 = Math.max(1, Math.round(1000 / (_0x29ee7b.delay?.[0] || 100)));
    console.log("[TOGSTATUS] Animated sticker: " + _0x35a98a + " frames @ " + _0x277e99 + " fps");
    for (let _0x3d8f3b = 0; _0x3d8f3b < _0x35a98a; _0x3d8f3b++) {
      await sharp(_0x5cfa5d, {
        animated: false,
        page: _0x3d8f3b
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
      }).toFile(fspath.join(_0x127b4c, "frame_" + String(_0x3d8f3b).padStart(4, "0") + ".jpg"));
    }
    await new Promise((_0x5d04db, _0x199462) => {
      exec("ffmpeg -y -framerate " + _0x277e99 + " -i \"" + _0x127b4c + "/frame_%04d.jpg\" -c:v libx264 -pix_fmt yuv420p -profile:v baseline -level 3.0 " + ("-preset fast -crf 23 -movflags +faststart \"" + _0x155159 + "\""), _0x2b315b => _0x2b315b ? _0x199462(new Error("ffmpeg MP4 assembly failed: " + _0x2b315b.message)) : _0x5d04db());
    });
    const _0x41165a = fs.readFileSync(_0x155159);
    if (!_0x41165a || _0x41165a.length === 0) {
      throw new Error("MP4 output is empty");
    }
    console.log("[GSTATUS] MP4 ready: " + _0x41165a.length + " bytes");
    return _0x41165a;
  } finally {
    try {
      fs.unlinkSync(_0x5cfa5d);
    } catch (_0x309d6d) {}
    try {
      fs.unlinkSync(_0x155159);
    } catch (_0x4e7577) {}
    try {
      if (fs.existsSync(_0x127b4c)) {
        fs.readdirSync(_0x127b4c).forEach(_0x5c5515 => {
          try {
            fs.unlinkSync(fspath.join(_0x127b4c, _0x5c5515));
          } catch (_0x3eef25) {}
        });
        fs.rmdirSync(_0x127b4c);
      }
    } catch (_0x1ef76a) {}
  }
}
module.exports = async _0x5c6705 => {
  const {
    sock: _0x386343,
    msg: _0x311c28,
    jid: _0x4c21f0,
    fromGroup: _0x55b40e,
    reply: _0xe8c286,
    args: _0x140f39,
    react: _0x42705e
  } = _0x5c6705;
  let _0x21efce = _0x4c21f0;
  let _0x46ff24 = [..._0x140f39];
  if (_0x140f39.length > 0 && /^\d{10,}@g\.us$/.test(_0x140f39[0])) {
    _0x21efce = _0x140f39[0];
    _0x46ff24 = _0x140f39.slice(1);
  }
  if (!_0x21efce.endsWith("@g.us")) {
    if (_0x55b40e) {
      return _0xe8c286("📢 *Togstatus*\n\nTarget a group with `.togstatus [groupJid] [caption]`\nExample: `.togstatus 120363…@g.us Hello`\n\n_Cross‑group targeting is supported._Reply to media or provide text to post as group status.\n\n• `.togstatus [caption]` — post text status\n• Reply to image/video/audio/sticker + `.togstatus [caption]`\n• `.togstatus [groupJid] [caption]` — target another group\n\n_Stickers auto‑convert: static → image, animated → video_Provide a valid JID + reply to media or provide text to post as group status.\n\n_Get group JIDs with `.alljid`_");
    } else {
      return _0xe8c286("❌ A valid group JID is required to post a group status.\n\n• `.togstatus [groupJid] [caption]` — post text status\n• Reply to media + `.togstatus [groupJid] [caption]`\n\n💡 Get your group JIDs with `.alljid`");
    }
  }
  const _0x1bfec0 = _0x46ff24.join(" ").trim();
  console.log("[TOGSTATUS] Target: " + _0x21efce);
  const _0x154e42 = _0x311c28.message?.extendedTextMessage?.contextInfo || _0x311c28.message?.imageMessage?.contextInfo || _0x311c28.message?.videoMessage?.contextInfo || _0x311c28.message?.audioMessage?.contextInfo || _0x311c28.message?.stickerMessage?.contextInfo || _0x311c28.message?.documentMessage?.contextInfo;
  const _0x5ee717 = _0x154e42?.quotedMessage;
  const _0x449b4 = !!_0x5ee717;
  if (!_0x449b4 && !_0x1bfec0) {
    if (_0x55b40e) {
      return _0xe8c286("📢 *Togstatus*\n\nTarget a group with `.togstatus [groupJid] [caption]`\nExample: `.togstatus 120363…@g.us Hello`\n\n_Cross‑group targeting is supported._Reply to media or provide text to post as group status.\n\n• `.togstatus [caption]` — post text status\n• Reply to image/video/audio/sticker + `.togstatus [caption]`\n• `.togstatus [groupJid] [caption]` — target another group\n\n_Stickers auto‑convert: static → image, animated → video_Provide a valid JID + reply to media or provide text to post as group status.\n\n_Get group JIDs with `.alljid`_");
    } else {
      return _0xe8c286("📢 *Togstatus*\n\nTarget a group with `.togstatus [groupJid] [caption]`\nExample: `.togstatus 120363…@g.us Hello`\n\n_Cross‑group targeting is supported._Reply to media or provide text to post as group status.\n\n• `.togstatus [caption]` — post text status\n• Reply to image/video/audio/sticker + `.togstatus [caption]`\n• `.togstatus [groupJid] [caption]` — target another group\n\n_Stickers auto‑convert: static → image, animated → video_Provide a valid JID + reply to media or provide text to post as group status.\n\n_Get group JIDs with `.alljid`_");
    }
  }
  await _0x42705e("⏳");
  if (!_0x449b4 && _0x1bfec0) {
    try {
      await _0x386343.sendMessage(_0x21efce, {
        text: _0x1bfec0,
        backgroundColor: STATUS_BG,
        font: 2,
        groupStatus: true
      });
      await _0x42705e("✅");
      setTimeout(() => _0x386343.sendMessage(_0x4c21f0, {
        react: {
          text: "",
          key: _0x311c28.key
        }
      }).catch(() => {}), 3000);
      return _0xe8c286("✅ Status posted successfully.");
    } catch (_0x46b29e) {
      await _0x42705e("❌");
      return _0xe8c286("❌ Failed to post status: " + _0x46b29e.message);
    }
  }
  const _0x37a33c = Object.keys(_0x5ee717)[0] || "";
  if (_0x37a33c === "conversation" || _0x37a33c === "extendedTextMessage") {
    const _0xbbf372 = _0x5ee717.conversation || _0x5ee717.extendedTextMessage?.text || "";
    const _0x12e95d = _0x1bfec0 || _0xbbf372;
    if (!_0x12e95d) {
      await _0x42705e("❌");
      return _0xe8c286("❌ The quoted text message is empty and no caption was provided.");
    }
    try {
      await _0x386343.sendMessage(_0x21efce, {
        text: _0x12e95d,
        backgroundColor: STATUS_BG,
        font: 2,
        groupStatus: true
      });
      await _0x42705e("✅");
      setTimeout(() => _0x386343.sendMessage(_0x4c21f0, {
        react: {
          text: "",
          key: _0x311c28.key
        }
      }).catch(() => {}), 3000);
      return _0xe8c286("✅ Status posted successfully.");
    } catch (_0x594c9a) {
      await _0x42705e("❌");
      return _0xe8c286("❌ Failed to post status: " + _0x594c9a.message);
    }
  }
  const _0x537d8e = _0x37a33c;
  console.log("[TOGSTATUS] Quoted type: " + _0x537d8e);
  let _0x2c4a41;
  try {
    _0x2c4a41 = await downloadMediaMessage({
      key: {
        remoteJid: _0x154e42.participant || _0x4c21f0,
        id: _0x154e42.stanzaId,
        fromMe: false
      },
      message: _0x5ee717
    }, "buffer", {}, {
      logger: _0x386343.logger || console,
      reuploadRequest: _0x386343.updateMediaMessage
    });
  } catch (_0x28b824) {
    console.error("[GSTATUS] Download failed:", _0x28b824.message);
    await _0x42705e("❌");
    return _0xe8c286("❌ Failed to download quoted media: " + _0x28b824.message);
  }
  if (!_0x2c4a41 || _0x2c4a41.length === 0) {
    await _0x42705e("❌");
    return _0xe8c286("❌ Downloaded media buffer is empty.");
  }
  console.log("[GSTATUS] Buffer: " + _0x2c4a41.length + " bytes, type: " + _0x537d8e);
  try {
    const _0x253095 = _0x1bfec0 || _0x5ee717?.[_0x537d8e]?.caption || "";
    const _0x2cab80 = _0x42738d => {
      if (_0x253095) {
        _0x42738d.caption = _0x253095;
      }
      _0x42738d.groupStatus = true;
      return _0x386343.sendMessage(_0x21efce, _0x42738d);
    };
    if (/image/i.test(_0x537d8e)) {
      await _0x2cab80({
        image: _0x2c4a41,
        mimetype: "image/jpeg"
      });
    } else if (/video/i.test(_0x537d8e)) {
      await _0x2cab80({
        video: _0x2c4a41,
        mimetype: "video/mp4"
      });
    } else if (/audio/i.test(_0x537d8e)) {
      if (_0x2c4a41.length > MAX_AUDIO_BYTES) {
        await _0x42705e("❌");
        return _0xe8c286("❌ Audio too large (" + (_0x2c4a41.length / 1024 / 1024).toFixed(1) + " MB). " + ("Max allowed is " + MAX_AUDIO_BYTES / 1024 / 1024 + " MB."));
      }
      let _0x2d1dc4;
      try {
        _0x2d1dc4 = await safeToOpus(_0x2c4a41);
      } catch (_0x7ddfd4) {
        await _0x42705e("❌");
        return _0xe8c286("❌ Audio conversion failed.\n_Ensure ffmpeg is installed with libopus support._\n" + ("Error: " + _0x7ddfd4.message));
      }
      if (_0x2d1dc4.length === 0) {
        await _0x42705e("❌");
        return _0xe8c286("❌ Encoded audio buffer is empty — source may be silent or corrupt.");
      }
      await _0x386343.sendMessage(_0x21efce, {
        audio: _0x2d1dc4,
        mimetype: "audio/ogg; codecs=opus",
        ptt: true,
        contextInfo: {
          isGroupStatus: true
        }
      });
    } else if (/sticker/i.test(_0x537d8e)) {
      const _0x4a73e0 = !!_0x5ee717.stickerMessage?.isAnimated;
      console.log("[GSTATUS] Sticker: animated=" + _0x4a73e0);
      if (_0x4a73e0) {
        let _0x37551e;
        try {
          _0x37551e = await stickerToVideo(_0x2c4a41);
        } catch (_0x45667a) {
          await _0x42705e("❌");
          return _0xe8c286("❌ Failed to convert animated sticker to video.\n_Ensure ffmpeg (libx264) and sharp are installed._\n" + ("Error: " + _0x45667a.message));
        }
        await _0x2cab80({
          video: _0x37551e,
          mimetype: "video/mp4"
        });
      } else {
        let _0x4dc9d9;
        try {
          _0x4dc9d9 = await stickerToImage(_0x2c4a41);
        } catch (_0x806a44) {
          await _0x42705e("❌");
          return _0xe8c286("❌ Failed to convert sticker to image.\n_Ensure sharp is installed (`npm i sharp`)._\n" + ("Error: " + _0x806a44.message));
        }
        await _0x2cab80({
          image: _0x4dc9d9,
          mimetype: "image/jpeg"
        });
      }
    } else if (/document/i.test(_0x537d8e)) {
      await _0x2cab80({
        document: _0x2c4a41,
        mimetype: _0x5ee717.documentMessage?.mimetype || "application/octet-stream",
        fileName: _0x5ee717.documentMessage?.fileName || "file"
      });
    } else {
      await _0x42705e("❌");
      return _0xe8c286("❌ Unsupported media type: `" + _0x537d8e + "`");
    }
  } catch (_0x1b4b36) {
    console.error("[GSTATUS] Send failed for " + _0x21efce + ":", _0x1b4b36.message);
    await _0x42705e("❌");
    return _0xe8c286("❌ Status push failed: " + _0x1b4b36.message);
  }
  await _0x42705e("✅");
  setTimeout(() => _0x386343.sendMessage(_0x4c21f0, {
    react: {
      text: "",
      key: _0x311c28.key
    }
  }).catch(() => {}), 3000);
  return _0xe8c286("✅ Status posted successfully.");
};