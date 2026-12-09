const axios = require("axios");
const {
  downloadFromUguu,
  API_URL
} = require("../lib/convertStudio");
const exec = async _0x580439 => {
  const _0x130de6 = _0x580439.args.join(" ");
  if (!_0x130de6) {
    return _0x580439.reply("❌ Usage: `.tts Hello how are you`");
  }
  await _0x580439.reply("⏳ Generating voice...");
  try {
    const _0x2115b6 = await axios.post(API_URL + "/api/convert/tts", {
      text: _0x130de6,
      lang: "en",
      bot: _0x580439.config?.botName || "DIFASI BOT"
    }, {
      timeout: 60000
    });
    if (!_0x2115b6.data?.ok) {
      throw new Error(_0x2115b6.data?.error || "TTS failed");
    }
    const _0x59661b = await downloadFromUguu(_0x2115b6.data.url);
    await _0x580439.sock.sendMessage(_0x580439.jid, {
      audio: _0x59661b,
      mimetype: "audio/ogg; codecs=opus",
      ptt: true
    }, {
      quoted: _0x580439.msg
    });
  } catch (_0x3a0ab6) {
    return _0x580439.reply("❌ TTS error: " + _0x3a0ab6.message);
  }
};
exec.name = "tts";
exec.aliases = ["say", "voice"];
exec.category = "tools";
module.exports = exec;