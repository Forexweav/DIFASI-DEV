'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const ffmpeg = require("fluent-ffmpeg");
const ffmpegPath = process.env.FFMPEG_PATH || "ffmpeg";
const {
  Readable,
  PassThrough
} = require("stream");
ffmpeg.setFfmpegPath(ffmpegPath);
const convertToVoiceNote = _0x481800 => {
  return new Promise((_0x3638f5, _0x553e43) => {
    const _0x45812e = new PassThrough();
    const _0x566533 = [];
    _0x45812e.on("data", _0x40b440 => _0x566533.push(_0x40b440));
    _0x45812e.on("end", () => _0x3638f5(Buffer.concat(_0x566533)));
    _0x45812e.on("error", _0x553e43);
    ffmpeg(Readable.from(_0x481800)).noVideo().audioCodec("libopus").audioChannels(1).audioFrequency(48000).audioBitrate("64k").format("ogg").on("error", _0x4717a0 => _0x553e43(new Error("FFmpeg failed: " + _0x4717a0.message))).pipe(_0x45812e, {
      end: true
    });
  });
};
module.exports = async _0x4ebbbc => {
  const {
    sock: _0x4e90ea,
    msg: _0xe8317a,
    jid: _0xda2f1d,
    quoted: _0x2a77d3,
    reply: _0xe9682a,
    react: _0x53b2aa
  } = _0x4ebbbc;
  if (!_0x2a77d3 || !_0x2a77d3.message) {
    return _0xe9682a("🎤 *To Voice Note*\n\nReply to an audio file or a video to convert it to a WhatsApp voice note.");
  }
  let _0x2cd23b = _0x2a77d3.message;
  if (_0x2cd23b.groupStatusMessageV2?.message) {
    _0x2cd23b = _0x2cd23b.groupStatusMessageV2.message;
  }
  if (_0x2cd23b.viewOnceMessageV2?.message) {
    _0x2cd23b = _0x2cd23b.viewOnceMessageV2.message;
  }
  const _0x10e093 = Object.keys(_0x2cd23b)[0];
  let _0x5530e7 = null;
  let _0x42a44b = null;
  let _0x5f08d7 = "";
  if (_0x10e093 === "videoMessage") {
    _0x5530e7 = _0x2cd23b.videoMessage;
    _0x42a44b = "video";
    _0x5f08d7 = ".mp4";
  } else if (_0x10e093 === "audioMessage") {
    _0x5530e7 = _0x2cd23b.audioMessage;
    _0x42a44b = "audio";
    _0x5f08d7 = ".mp3";
  } else if (_0x10e093 === "documentMessage") {
    const _0x1ce156 = _0x2cd23b.documentMessage.mimetype || "";
    if (_0x1ce156.includes("video")) {
      _0x5530e7 = _0x2cd23b.documentMessage;
      _0x42a44b = "document";
      _0x5f08d7 = ".mp4";
    } else if (_0x1ce156.includes("audio")) {
      _0x5530e7 = _0x2cd23b.documentMessage;
      _0x42a44b = "document";
      _0x5f08d7 = ".mp3";
    }
  }
  if (!_0x5530e7) {
    return _0xe9682a("❌ Please reply to a video or audio file (not a photo/sticker).");
  }
  await _0x53b2aa("🎙️");
  try {
    const _0x32e55f = await downloadContentFromMessage(_0x5530e7, _0x42a44b);
    const _0x3ef699 = [];
    for await (const _0xce0174 of _0x32e55f) {
      _0x3ef699.push(_0xce0174);
    }
    const _0x89566d = Buffer.concat(_0x3ef699);
    if (!_0x89566d || _0x89566d.length === 0) {
      throw new Error("Downloaded file is empty or too large.");
    }
    const _0x363cfa = await convertToVoiceNote(_0x89566d);
    if (_0x363cfa.length === 0) {
      throw new Error("Conversion resulted in an empty file.");
    }
    await _0x4e90ea.sendMessage(_0xda2f1d, {
      audio: _0x363cfa,
      mimetype: "audio/ogg; codecs=opus",
      ptt: true
    }, {
      quoted: _0xe8317a
    });
    await _0x53b2aa("✅");
    setTimeout(() => {
      _0x4e90ea.sendMessage(_0xda2f1d, {
        react: {
          text: "",
          key: _0xe8317a.key
        }
      }).catch(() => {});
    }, 3000);
  } catch (_0x355fee) {
    console.error("[TOPPT]", _0x355fee.message);
    await _0x53b2aa("❌");
    return _0xe9682a("❌ Failed to convert to voice note.\n_Reason: " + _0x355fee.message + "_");
  }
};