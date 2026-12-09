'use strict';

const {
  downloadMediaMessage,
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
const MAX_AUDIO_BYTES = 16777216;
function probeIsOpus(_0x11fa0b) {
  return new Promise(_0x46a622 => {
    const _0x806cf7 = spawn("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_streams", "pipe:0"]);
    const _0x3503b5 = [];
    _0x806cf7.stdout.on("data", _0x51fad2 => _0x3503b5.push(_0x51fad2));
    _0x806cf7.on("error", () => _0x46a622(false));
    _0x806cf7.on("close", () => {
      try {
        const _0x5d3481 = JSON.parse(Buffer.concat(_0x3503b5).toString());
        _0x46a622((_0x5d3481.streams || []).some(_0x16892a => _0x16892a.codec_name === "opus" && _0x16892a.codec_type === "audio"));
      } catch {
        _0x46a622(false);
      }
    });
    _0x806cf7.stdin.write(_0x11fa0b);
    _0x806cf7.stdin.end();
  });
}
function toOpus(_0x40a32c) {
  return new Promise((_0x230b47, _0x1890d3) => {
    const _0x1c5035 = spawn("ffmpeg", ["-v", "error", "-i", "pipe:0", "-map", "0:a:0", "-map_metadata", "-1", "-c:a", "libopus", "-ar", "48000", "-ac", "1", "-b:a", "64k", "-vbr", "on", "-compression_level", "10", "-af", "aresample=resampler=swr", "-f", "ogg", "pipe:1"]);
    const _0x5e6271 = [];
    const _0x4f20ef = [];
    _0x1c5035.stdout.on("data", _0x4be13c => _0x5e6271.push(_0x4be13c));
    _0x1c5035.stderr.on("data", _0x167ba2 => _0x4f20ef.push(_0x167ba2));
    _0x1c5035.stdin.on("error", () => {});
    _0x1c5035.on("error", _0x3f45d4 => _0x1890d3(new Error("ffmpeg spawn: " + _0x3f45d4.message)));
    _0x1c5035.on("close", _0x19e14a => {
      const _0x375822 = Buffer.concat(_0x5e6271);
      if (_0x19e14a === 0 && _0x375822.length > 0) {
        return _0x230b47(_0x375822);
      }
      _0x1890d3(new Error("ffmpeg exit " + _0x19e14a + ": " + Buffer.concat(_0x4f20ef).toString().slice(0, 400)));
    });
    _0x1c5035.stdin.write(_0x40a32c);
    _0x1c5035.stdin.end();
  });
}
async function safeToOpus(_0x186c4d) {
  if (await probeIsOpus(_0x186c4d)) {
    console.log("[LOSSLESS] Audio already OGG/Opus — skipping re-encode");
    return _0x186c4d;
  }
  try {
    return await toOpus(_0x186c4d);
  } catch (_0x490719) {
    console.warn("[LOSSLESS] Primary encode failed, trying safe-mode:", _0x490719.message);
    const _0x1b8e88 = await new Promise((_0x28eba0, _0x47a6c5) => {
      const _0xb9582a = spawn("ffmpeg", ["-v", "error", "-i", "pipe:0", "-map", "0:a:0", "-map_metadata", "-1", "-acodec", "pcm_s16le", "-ar", "48000", "-ac", "1", "-f", "wav", "pipe:1"]);
      const _0x346718 = [];
      _0xb9582a.stdout.on("data", _0x1c98bc => _0x346718.push(_0x1c98bc));
      _0xb9582a.stderr.on("data", () => {});
      _0xb9582a.stdin.on("error", () => {});
      _0xb9582a.on("error", _0x47a6c5);
      _0xb9582a.on("close", _0x43b48a => {
        const _0x530a56 = Buffer.concat(_0x346718);
        if (_0x43b48a === 0 && _0x530a56.length > 0) {
          return _0x28eba0(_0x530a56);
        }
        _0x47a6c5(new Error("Safe-mode PCM decode failed"));
      });
      _0xb9582a.stdin.write(_0x186c4d);
      _0xb9582a.stdin.end();
    });
    return await new Promise((_0x13f1a1, _0x57992e) => {
      const _0xc63c84 = spawn("ffmpeg", ["-v", "error", "-f", "wav", "-i", "pipe:0", "-map_metadata", "-1", "-c:a", "libopus", "-ar", "48000", "-ac", "1", "-b:a", "64k", "-vbr", "on", "-compression_level", "10", "-f", "ogg", "pipe:1"]);
      const _0x525f52 = [];
      const _0xbbc05a = [];
      _0xc63c84.stdout.on("data", _0x2a2851 => _0x525f52.push(_0x2a2851));
      _0xc63c84.stderr.on("data", _0x98e533 => _0xbbc05a.push(_0x98e533));
      _0xc63c84.stdin.on("error", () => {});
      _0xc63c84.on("error", _0x57992e);
      _0xc63c84.on("close", _0x1aaee9 => {
        const _0x230e6e = Buffer.concat(_0x525f52);
        if (_0x1aaee9 === 0 && _0x230e6e.length > 0) {
          return _0x13f1a1(_0x230e6e);
        }
        _0x57992e(new Error("Safe-mode Opus encode failed (" + _0x1aaee9 + "): " + Buffer.concat(_0xbbc05a).toString().slice(0, 300)));
      });
      _0xc63c84.stdin.write(_0x1b8e88);
      _0xc63c84.stdin.end();
    });
  }
}
async function processLosslessVideo(_0x388e08) {
  const _0x505caa = Date.now();
  const _0x3bda10 = fspath.join(tmpdir(), "vg_loss_in_" + _0x505caa + ".bin");
  const _0x1410ce = fspath.join(tmpdir(), "vg_loss_out_" + _0x505caa + ".mp4");
  try {
    fs.writeFileSync(_0x3bda10, _0x388e08);
    const _0x4ba9e4 = ["-y", "-v", "error", "-i", _0x3bda10, "-c", "copy", "-movflags", "+faststart", _0x1410ce];
    const _0x3323c2 = spawn("ffmpeg", _0x4ba9e4);
    const _0x44d04b = [];
    await new Promise(_0x2fc07e => {
      _0x3323c2.stderr.on("data", _0x3c425a => _0x44d04b.push(_0x3c425a));
      _0x3323c2.on("error", () => _0x2fc07e());
      _0x3323c2.on("close", () => _0x2fc07e());
    });
    if (!fs.existsSync(_0x1410ce)) {
      throw new Error("ffmpeg produced no output file: " + Buffer.concat(_0x44d04b).toString().slice(0, 400));
    }
    const _0x41a10f = fs.readFileSync(_0x1410ce);
    if (!_0x41a10f || _0x41a10f.length < 1024) {
      throw new Error("ffmpeg output is empty or too small");
    }
    console.log("[LOSSLESS] Video out: " + (_0x41a10f.length / 1024 / 1024).toFixed(2) + " MB (Original Quality)");
    return _0x41a10f;
  } finally {
    try {
      fs.unlinkSync(_0x3bda10);
    } catch (_0x237d34) {}
    try {
      fs.unlinkSync(_0x1410ce);
    } catch (_0x489cb6) {}
  }
}
function mediaSourceFor(_0x4bcaa8) {
  const {
    msg: _0x5f23e7,
    jid: _0x1ff9d9,
    quoted: _0x3c9439
  } = _0x4bcaa8;
  if (!_0x3c9439?.message) {
    return null;
  }
  if (_0x3c9439.synthetic) {
    return {
      key: _0x5f23e7.key,
      message: _0x5f23e7.message
    };
  }
  return {
    key: {
      remoteJid: _0x3c9439.sender || _0x1ff9d9,
      id: _0x3c9439.stanzaId,
      fromMe: false
    },
    message: _0x3c9439.message
  };
}
function displayPrefix(_0x4938c8) {
  if (_0x4938c8 === "none" || _0x4938c8 === "" || _0x4938c8 == null) {
    return "";
  } else {
    return _0x4938c8;
  }
}
async function sendGroupStatus(_0x20eacc, _0x16a28e, {
  text = "",
  mediaBuffer = null,
  mime = "",
  colorArgb = STATUS_BG
}) {
  const _0x4e16cc = jidNormalizedUser(_0x20eacc.user?.id);
  const _0x4a1324 = {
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
  if (mediaBuffer) {
    let _0x216a98 = {};
    let _0x4ec771 = "";
    if (mime.startsWith("audio") || mime.includes("ogg") || mime.includes("opus")) {
      _0x216a98 = {
        audio: mediaBuffer,
        mimetype: "audio/ogg; codecs=opus",
        ptt: true
      };
      _0x4ec771 = "audioMessage";
    } else if (mime.startsWith("video") || mime.includes("mp4")) {
      _0x216a98 = {
        video: mediaBuffer,
        mimetype: "video/mp4",
        caption: text
      };
      _0x4ec771 = "videoMessage";
    } else {
      _0x216a98 = {
        image: mediaBuffer,
        mimetype: mime || "image/jpeg",
        caption: text
      };
      _0x4ec771 = "imageMessage";
    }
    const _0x4fb844 = await prepareWAMessageMedia(_0x216a98, {
      upload: _0x20eacc.waUploadToServer
    });
    if (_0x4ec771 === "audioMessage") {
      _0x4fb844.audioMessage.backgroundArgb = colorArgb >>> 0;
      _0x4fb844.audioMessage.backgroundColor = colorArgb >>> 0;
    }
    _0x4fb844[_0x4ec771].contextInfo = _0x4a1324;
    const _0x3f1cb7 = {
      groupStatusMessageV2: {
        message: _0x4fb844
      }
    };
    const _0x8be40f = generateWAMessageFromContent(_0x16a28e, _0x3f1cb7, {
      userJid: _0x4e16cc
    });
    await _0x20eacc.relayMessage(_0x16a28e, _0x8be40f.message, {
      messageId: _0x8be40f.key.id
    });
  } else {
    const _0x5abdea = {
      extendedTextMessage: {
        text: text || "Group Story",
        font: 1,
        backgroundArgb: colorArgb >>> 0,
        contextInfo: {
          forwardingScore: 0,
          featureEligibilities: {
            canBeReshared: true,
            canReceiveMultiReact: true
          },
          pairedMediaType: 0,
          isGroupStatus: true,
          statusAttributions: [{
            type: 6,
            groupStatus: {
              authorJid: _0x4e16cc
            }
          }]
        }
      }
    };
    const _0x5a09a5 = {
      groupStatusMessageV2: {
        message: _0x5abdea
      }
    };
    const _0x321dcc = generateWAMessageFromContent(_0x16a28e, _0x5a09a5, {
      userJid: _0x4e16cc
    });
    await _0x20eacc.relayMessage(_0x16a28e, _0x321dcc.message, {
      messageId: _0x321dcc.key.id
    });
  }
}
module.exports = async _0x5f0165 => {
  const {
    sock: _0x185a36,
    msg: _0x42b84a,
    jid: _0x1f503c,
    fromGroup: _0x24bebd,
    reply: _0x46bbcc,
    args: _0x14b7bd,
    react: _0x35c6e7,
    quoted: _0x221591,
    prefix: _0x2ffa54,
    command: _0x272169
  } = _0x5f0165;
  const _0x598b44 = displayPrefix(_0x2ffa54);
  const _0x2fdb37 = "" + _0x598b44 + _0x272169;
  let _0x144be8 = _0x1f503c;
  let _0x1c3139 = [..._0x14b7bd];
  if (_0x14b7bd.length > 0 && /^\d{10,}@g\.us$/.test(_0x14b7bd[0])) {
    _0x144be8 = _0x14b7bd[0];
    _0x1c3139 = _0x14b7bd.slice(1);
  }
  if (!_0x144be8.endsWith("@g.us")) {
    return _0x46bbcc("❌ A valid group JID is required.\nUsage: `" + _0x2fdb37 + " [groupJid] [caption]`");
  }
  const _0x510b48 = _0x1c3139.join(" ").trim();
  console.log("[LOSSLESS] Target: " + _0x144be8);
  const _0x4c0dbd = _0x221591?.message || null;
  const _0x27671f = !!_0x4c0dbd;
  if (!_0x27671f && !_0x510b48) {
    return _0x46bbcc("📢 Reply to a photo/video or provide text to post to a group status.");
  }
  await _0x35c6e7("⏳");
  if (!_0x27671f && _0x510b48) {
    try {
      await sendGroupStatus(_0x185a36, _0x144be8, {
        text: _0x510b48
      });
      await _0x35c6e7("✅");
      setTimeout(() => _0x185a36.sendMessage(_0x1f503c, {
        react: {
          text: "",
          key: _0x42b84a.key
        }
      }).catch(() => {}), 3000);
      return _0x46bbcc("✅ Status posted.");
    } catch (_0x3e941f) {
      await _0x35c6e7("❌");
      return _0x46bbcc("❌ Failed: " + _0x3e941f.message);
    }
  }
  const _0x51b844 = Object.keys(_0x4c0dbd || {})[0] || "";
  if (_0x51b844 === "conversation" || _0x51b844 === "extendedTextMessage") {
    const _0x6a7a67 = _0x4c0dbd.conversation || _0x4c0dbd.extendedTextMessage?.text || "";
    const _0x33a55c = _0x510b48 || _0x6a7a67;
    try {
      await sendGroupStatus(_0x185a36, _0x144be8, {
        text: _0x33a55c
      });
      await _0x35c6e7("✅");
      setTimeout(() => _0x185a36.sendMessage(_0x1f503c, {
        react: {
          text: "",
          key: _0x42b84a.key
        }
      }).catch(() => {}), 3000);
      return _0x46bbcc("✅ Status posted.");
    } catch (_0x46c2ed) {
      await _0x35c6e7("❌");
      return _0x46bbcc("❌ Failed: " + _0x46c2ed.message);
    }
  }
  const _0x1995ff = _0x51b844;
  const _0x4760af = mediaSourceFor(_0x5f0165);
  if (!_0x4760af) {
    await _0x35c6e7("❌");
    return _0x46bbcc("❌ No media found to post.");
  }
  let _0x211f6b;
  try {
    _0x211f6b = await downloadMediaMessage(_0x4760af, "buffer", {}, {
      logger: _0x185a36.logger || console,
      reuploadRequest: _0x185a36.updateMediaMessage
    });
  } catch (_0x241c08) {
    await _0x35c6e7("❌");
    return _0x46bbcc("❌ Failed to download media: " + _0x241c08.message);
  }
  try {
    const _0xc59ad2 = !_0x221591?.synthetic && _0x4c0dbd?.[_0x1995ff]?.caption || "";
    const _0x167afd = _0x510b48 || _0xc59ad2 || "";
    if (/image/i.test(_0x1995ff)) {
      await sendGroupStatus(_0x185a36, _0x144be8, {
        text: _0x167afd,
        mediaBuffer: _0x211f6b,
        mime: "image/jpeg"
      });
    } else if (/video/i.test(_0x1995ff)) {
      let _0x150302;
      try {
        _0x150302 = await processLosslessVideo(_0x211f6b);
      } catch (_0x4c3ecf) {
        await _0x35c6e7("❌");
        return _0x46bbcc("❌ Lossless video processing failed.\n_Reason: " + _0x4c3ecf.message + "_");
      }
      await sendGroupStatus(_0x185a36, _0x144be8, {
        text: _0x167afd,
        mediaBuffer: _0x150302,
        mime: "video/mp4"
      });
    } else if (/audio/i.test(_0x1995ff)) {
      let _0x3d1767;
      try {
        _0x3d1767 = await safeToOpus(_0x211f6b);
      } catch (_0x48616d) {
        await _0x35c6e7("❌");
        return _0x46bbcc("❌ Audio processing failed: " + _0x48616d.message);
      }
      await sendGroupStatus(_0x185a36, _0x144be8, {
        mediaBuffer: _0x3d1767,
        mime: "audio/ogg; codecs=opus"
      });
    } else {
      await _0x35c6e7("❌");
      return _0x46bbcc("❌ Unsupported media type: `" + _0x1995ff + "`");
    }
    await _0x35c6e7("✅");
    setTimeout(() => _0x185a36.sendMessage(_0x1f503c, {
      react: {
        text: "",
        key: _0x42b84a.key
      }
    }).catch(() => {}), 3000);
    return _0x46bbcc("✅ Lossless status posted successfully.");
  } catch (_0x5133e3) {
    console.error("[LOSSLESS] Send failed:", _0x5133e3.message);
    await _0x35c6e7("❌");
    return _0x46bbcc("❌ Status push failed: " + _0x5133e3.message);
  }
};