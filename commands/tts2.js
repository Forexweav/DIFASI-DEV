const googleTTS = require("google-tts-api");
const {
  execSync
} = require("child_process");
const fs = require("fs");
const path = require("path");
const tmpDir = path.join(__dirname, "..", "tmp");
module.exports = async _0x5f8a24 => {
  const {
    sock: _0x58f7d3,
    msg: _0x388373,
    args: _0xeac3fa,
    prefix: _0x433183
  } = _0x5f8a24;
  let _0x2a6fb4 = _0xeac3fa.join(" ").trim();
  if (!_0x2a6fb4) {
    return _0x5f8a24.reply("🗣️ *Text to Speech2*\n\nUsage:\n" + (_0x433183 + "tts2 Your text here\n\n") + "For other languages:\n" + (_0x433183 + "tts2 #fr Bonjour\n") + (_0x433183 + "tts2 #hi Namaste\n") + (_0x433183 + "tts2 #sw Habari yako\n\n") + "Only 2‑letter language codes after # are accepted.");
  }
  let _0x2317b6 = "en";
  const _0x2c848a = _0xeac3fa[0];
  if (_0x2c848a && _0x2c848a.startsWith("#")) {
    const _0x4c027b = _0x2c848a.slice(1).toLowerCase();
    if (/^[a-z]{2}$/.test(_0x4c027b)) {
      _0x2317b6 = _0x4c027b;
      _0x2a6fb4 = _0xeac3fa.slice(1).join(" ").trim();
    } else {
      return _0x5f8a24.reply("❌ Invalid language code! Use exactly two letters after #, e.g. `#fr`");
    }
  }
  if (!_0x2a6fb4) {
    return _0x5f8a24.reply("❌ Please provide text after the language code.");
  }
  if (_0x2a6fb4.length > 200) {
    return _0x5f8a24.reply("❌ Text is too long! Maximum 200 characters allowed.");
  }
  let _0x15b3ff;
  let _0xa44321;
  try {
    fs.mkdirSync(tmpDir, {
      recursive: true
    });
    const _0x1ee1b7 = await googleTTS.getAudioBase64(_0x2a6fb4, {
      lang: _0x2317b6,
      slow: false,
      host: "https://translate.google.com"
    });
    const _0x1c11a6 = Buffer.from(_0x1ee1b7, "base64");
    _0x15b3ff = path.join(tmpDir, "tts_" + Date.now() + ".mp3");
    _0xa44321 = path.join(tmpDir, "tts_" + Date.now() + ".ogg");
    fs.writeFileSync(_0x15b3ff, _0x1c11a6);
    execSync("ffmpeg -y -i \"" + _0x15b3ff + "\" -c:a libopus -b:a 16k \"" + _0xa44321 + "\"", {
      stdio: "ignore"
    });
    await _0x58f7d3.sendMessage(_0x388373.key.remoteJid, {
      audio: fs.readFileSync(_0xa44321),
      mimetype: "audio/ogg; codecs=opus",
      ptt: true
    }, {
      quoted: _0x388373
    });
  } catch (_0x14cd17) {
    console.error("[TTS]", _0x14cd17);
    _0x5f8a24.reply("❌ Failed to generate speech.");
  } finally {
    try {
      if (_0x15b3ff) {
        fs.unlinkSync(_0x15b3ff);
      }
    } catch (_0x126077) {}
    try {
      if (_0xa44321) {
        fs.unlinkSync(_0xa44321);
      }
    } catch (_0x4c0c87) {}
  }
};