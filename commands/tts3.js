const googleTTS = require("google-tts-api");
const {
  execSync
} = require("child_process");
const fs = require("fs");
const path = require("path");
const tmpDir = path.join(__dirname, "..", "tmp");
module.exports = async _0x5bacec => {
  const {
    sock: _0x38e93f,
    msg: _0x1806c6,
    args: _0x1fbcbe,
    prefix: _0x26ddcf
  } = _0x5bacec;
  let _0x11a032 = _0x1fbcbe.join(" ").trim();
  if (!_0x11a032) {
    return _0x5bacec.reply("🗣️ *Text to Speech3*\n\nUsage:\n" + (_0x26ddcf + "tts3 Your text here\n\n") + "For other languages:\n" + (_0x26ddcf + "tts3 #fr Bonjour\n") + (_0x26ddcf + "tts3 #hi Namaste\n") + (_0x26ddcf + "tts3 #sw Habari yako\n\n") + "Only 2‑letter language codes after # are accepted.");
  }
  let _0x11f9a2 = "en";
  const _0x141c8c = _0x1fbcbe[0];
  if (_0x141c8c && _0x141c8c.startsWith("#")) {
    const _0x852c06 = _0x141c8c.slice(1).toLowerCase();
    if (/^[a-z]{2}$/.test(_0x852c06)) {
      _0x11f9a2 = _0x852c06;
      _0x11a032 = _0x1fbcbe.slice(1).join(" ").trim();
    } else {
      return _0x5bacec.reply("❌ Invalid language code! Use exactly two letters after #, e.g. `#fr`");
    }
  }
  if (!_0x11a032) {
    return _0x5bacec.reply("❌ Please provide text after the language code.");
  }
  if (_0x11a032.length > 200) {
    return _0x5bacec.reply("❌ Text is too long! Maximum 200 characters allowed.");
  }
  let _0x3d94bf;
  let _0x32ad67;
  try {
    fs.mkdirSync(tmpDir, {
      recursive: true
    });
    const _0x3cae65 = await googleTTS.getAudioBase64(_0x11a032, {
      lang: _0x11f9a2,
      slow: false,
      host: "https://translate.google.com"
    });
    const _0x9364ab = Buffer.from(_0x3cae65, "base64");
    _0x3d94bf = path.join(tmpDir, "tts_" + Date.now() + ".mp3");
    _0x32ad67 = path.join(tmpDir, "tts_" + Date.now() + ".ogg");
    fs.writeFileSync(_0x3d94bf, _0x9364ab);
    execSync("ffmpeg -y -i \"" + _0x3d94bf + "\" -c:a libopus -b:a 16k \"" + _0x32ad67 + "\"", {
      stdio: "ignore"
    });
    await _0x38e93f.sendMessage(_0x1806c6.key.remoteJid, {
      audio: fs.readFileSync(_0x32ad67),
      mimetype: "audio/ogg; codecs=opus",
      ptt: true
    }, {
      quoted: _0x1806c6
    });
  } catch (_0x57f4a4) {
    console.error("[TTS]", _0x57f4a4);
    _0x5bacec.reply("❌ Failed to generate speech.");
  } finally {
    try {
      if (_0x3d94bf) {
        fs.unlinkSync(_0x3d94bf);
      }
    } catch (_0x4be7de) {}
    try {
      if (_0x32ad67) {
        fs.unlinkSync(_0x32ad67);
      }
    } catch (_0x3de09d) {}
  }
};