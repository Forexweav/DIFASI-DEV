const fetch = require("node-fetch");
const {
  execSync
} = require("child_process");
const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
function getTmpDir() {
  const _0x15e438 = get().baseDir || path.join(__dirname, "..");
  return path.join(_0x15e438, "tmp");
}
module.exports = async (_0x290525, _0x349e0f) => {
  const {
    sock: _0x25769d,
    msg: _0x50c7a9,
    jid: _0x12f37a,
    args: _0x387092,
    prefix: _0x3e6207,
    command: _0x24996c
  } = _0x290525;
  const _0x161eb9 = _0x387092.join(" ").trim();
  if (!_0x161eb9) {
    return _0x290525.reply("🎤 *" + _0x24996c + "* — speak as " + _0x349e0f + "\n\nUsage: " + _0x3e6207 + _0x24996c + " <text>");
  }
  let _0x34a4e5;
  let _0xd435c4;
  try {
    const _0xa4350b = getTmpDir();
    fs.mkdirSync(_0xa4350b, {
      recursive: true
    });
    const _0x451986 = "https://apiskeith2-production-3020.up.railway.app/ai/tts?q=" + encodeURIComponent(_0x161eb9);
    const _0x454bc8 = await fetch(_0x451986);
    const _0x35ca7f = await _0x454bc8.json();
    if (!_0x35ca7f.status || !_0x35ca7f.result?.voices) {
      throw new Error("Invalid API response");
    }
    const _0x2f4a7c = _0x35ca7f.result.voices.find(_0x1d75c0 => _0x1d75c0.voice_name === _0x349e0f);
    if (!_0x2f4a7c || !_0x2f4a7c.audio_url) {
      throw new Error("Voice \"" + _0x349e0f + "\" not found");
    }
    const _0x4cc88e = await fetch(_0x2f4a7c.audio_url);
    const _0x11c423 = await _0x4cc88e.buffer();
    _0x34a4e5 = path.join(_0xa4350b, "tts_" + Date.now() + ".wav");
    _0xd435c4 = path.join(_0xa4350b, "tts_" + Date.now() + ".ogg");
    fs.writeFileSync(_0x34a4e5, _0x11c423);
    execSync("ffmpeg -y -i \"" + _0x34a4e5 + "\" -c:a libopus -b:a 16k \"" + _0xd435c4 + "\"", {
      stdio: "ignore"
    });
    await _0x25769d.sendMessage(_0x12f37a, {
      audio: fs.readFileSync(_0xd435c4),
      mimetype: "audio/ogg; codecs=opus",
      ptt: true
    }, {
      quoted: _0x50c7a9
    });
  } catch (_0x553f15) {
    console.error("[TTS]", _0x553f15);
    _0x290525.reply("❌ Failed to generate voice note.");
  } finally {
    try {
      if (_0x34a4e5) {
        fs.unlinkSync(_0x34a4e5);
      }
    } catch (_0x1d313b) {}
    try {
      if (_0xd435c4) {
        fs.unlinkSync(_0xd435c4);
      }
    } catch (_0x20d987) {}
  }
};