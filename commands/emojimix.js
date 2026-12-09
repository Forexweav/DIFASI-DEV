const axios = require("axios");
const fs = require("fs");
const path = require("path");
const {
  exec
} = require("child_process");
const {
  tmpdir
} = require("os");
const TENOR_KEY = "AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ";
module.exports = async _0x131afc => {
  const {
    sock: _0x2fd72d,
    msg: _0x3ff150,
    jid: _0x307a43,
    args: _0x112873,
    reply: _0x459307
  } = _0x131afc;
  const _0x936c96 = _0x112873.join(" ").trim();
  if (!_0x936c96) {
    return _0x459307("🎴 *EMOJIMIX*\n_Usage: .emojimix 😎+🥰_\n_Separate emojis with a + sign_\n✳️ Separate emojis with a *+* sign\n_Example: .emojimix 😎+🥰_\n❌ Please provide two emojis!\n❌ Failed to mix emojis!\n_Make sure you are using valid emojis_\n");
  }
  if (!_0x936c96.includes("+")) {
    return _0x459307("🎴 *EMOJIMIX*\n_Usage: .emojimix 😎+🥰_\n_Separate emojis with a + sign_\n✳️ Separate emojis with a *+* sign\n_Example: .emojimix 😎+🥰_\n❌ Please provide two emojis!\n❌ Failed to mix emojis!\n_Make sure you are using valid emojis_\n");
  }
  const [_0x20f30c, _0x521700] = _0x936c96.split("+").map(_0x1da188 => _0x1da188.trim());
  if (!_0x20f30c || !_0x521700) {
    return _0x459307("🎴 *EMOJIMIX*\n_Usage: .emojimix 😎+🥰_\n_Separate emojis with a + sign_\n✳️ Separate emojis with a *+* sign\n_Example: .emojimix 😎+🥰_\n❌ Please provide two emojis!\n❌ Failed to mix emojis!\n_Make sure you are using valid emojis_\n");
  }
  const _0x2fa3db = Date.now();
  const _0x5d470c = path.join(tmpdir(), "vanguard_emojimix_" + _0x2fa3db + ".png");
  const _0x598cb0 = path.join(tmpdir(), "vanguard_emojimix_" + _0x2fa3db + ".webp");
  try {
    const {
      data: _0x2c4001
    } = await axios.get("https://tenor.googleapis.com/v2/featured?key=" + TENOR_KEY + "&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5" + ("&q=" + encodeURIComponent(_0x20f30c) + "_" + encodeURIComponent(_0x521700)), {
      timeout: 15000
    });
    if (!_0x2c4001.results?.length) {
      return _0x459307("❌ These emojis cannot be mixed! Try different ones. 🎴");
    }
    const _0x1d67f3 = _0x2c4001.results[0].url;
    const {
      data: _0x2ef259
    } = await axios.get(_0x1d67f3, {
      responseType: "arraybuffer",
      timeout: 15000
    });
    fs.writeFileSync(_0x5d470c, Buffer.from(_0x2ef259));
    await new Promise((_0x38f4de, _0x237622) => {
      exec("ffmpeg -y -i \"" + _0x5d470c + "\" -vf \"scale=512:512:force_original_aspect_ratio=decrease,format=rgba,pad=512:512:(ow-iw)/2:(oh-ih)/2:color=#00000000\" \"" + _0x598cb0 + "\"", _0x3188fc => _0x3188fc ? _0x237622(_0x3188fc) : _0x38f4de());
    });
    const _0x5a3ec3 = fs.readFileSync(_0x598cb0);
    await _0x2fd72d.sendMessage(_0x307a43, {
      sticker: _0x5a3ec3
    }, {
      quoted: _0x3ff150
    });
  } catch (_0x42da3a) {
    await _0x459307("🎴 *EMOJIMIX*\n_Usage: .emojimix 😎+🥰_\n_Separate emojis with a + sign_\n✳️ Separate emojis with a *+* sign\n_Example: .emojimix 😎+🥰_\n❌ Please provide two emojis!\n❌ Failed to mix emojis!\n_Make sure you are using valid emojis_\n");
  } finally {
    try {
      fs.unlinkSync(_0x5d470c);
    } catch (_0x58f116) {}
    try {
      fs.unlinkSync(_0x598cb0);
    } catch (_0x40c17a) {}
  }
};