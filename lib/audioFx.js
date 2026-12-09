'use strict';

const {
  spawn
} = require("child_process");
const ffmpegPath = process.env.FFMPEG_PATH || "ffmpeg";
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
module.exports = async function applyAudioFx(_0x37b197, _0x3de59c, _0x135a22) {
  const {
    sock: _0x436dc3,
    msg: _0x12a61d,
    jid: _0x4f682a,
    quoted: _0x230ef7,
    reply: _0x1b61f3,
    react: _0x2979f9
  } = _0x37b197;
  if (!_0x230ef7 || !_0x230ef7.message?.audioMessage) {
    return _0x1b61f3("🎵 Reply to a voice note or audio file to apply *" + _0x3de59c + "* effect.");
  }
  await _0x2979f9("🎧");
  try {
    const _0x339d3d = await downloadMediaMessage(_0x230ef7, "buffer", {}, {
      logger: console
    });
    const _0x3ecbb1 = spawn(ffmpegPath, ["-i", "pipe:0", "-af", _0x135a22, "-f", "mp3", "pipe:1"]);
    const _0x290386 = [];
    const _0x41aaa2 = [];
    _0x3ecbb1.stdout.on("data", _0x376477 => _0x290386.push(_0x376477));
    _0x3ecbb1.stderr.on("data", _0x4d9e95 => _0x41aaa2.push(_0x4d9e95));
    _0x3ecbb1.stdin.on("error", () => {});
    _0x3ecbb1.on("close", async _0x5ab66f => {
      if (_0x5ab66f === 0 && _0x290386.length > 0) {
        await _0x436dc3.sendMessage(_0x4f682a, {
          audio: Buffer.concat(_0x290386),
          mimetype: "audio/mp4",
          ptt: true
        }, {
          quoted: _0x12a61d
        });
        await _0x2979f9("✅");
      } else {
        console.error("[AUDIOFX]", Buffer.concat(_0x41aaa2).toString());
        await _0x2979f9("❌");
        _0x1b61f3("❌ Failed to process audio.");
      }
    });
    _0x3ecbb1.stdin.write(_0x339d3d);
    _0x3ecbb1.stdin.end();
  } catch (_0x454e1d) {
    console.error("[AUDIOFX]", _0x454e1d.message);
    await _0x2979f9("❌");
    _0x1b61f3("❌ Error downloading audio.");
  }
};