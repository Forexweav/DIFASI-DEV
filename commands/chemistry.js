const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x54dab6 => {
  const {
    args: _0x5813ba,
    reply: _0x53a5a5,
    react: _0x21a74b,
    sock: _0x930503,
    msg: _0x26f920,
    jid: _0x2cdb77,
    prefix: _0xb0f96e
  } = _0x54dab6;
  const _0x48f92f = _0x5813ba.join(" ").trim();
  if (!_0x48f92f) {
    return _0x53a5a5("❌ Usage: " + _0xb0f96e + "chemistry <question>\nExample: " + _0xb0f96e + "chemistry what is the mass number of sodium");
  }
  const _0x274da2 = config.botName || defaults.botName || "DIFASI BOT";
  await _0x21a74b("🧪");
  try {
    const _0xb5376d = await fetchEduData("/chemistry", _0x48f92f);
    let _0x1b0831 = _0xb5376d.replace(/\*\*/g, "*") + ("\n> _Powered by " + _0x274da2 + "_");
    if (_0x1b0831.length > 3500) {
      const _0x206204 = Buffer.from(_0x1b0831, "utf8");
      await _0x930503.sendMessage(_0x2cdb77, {
        document: _0x206204,
        fileName: "chemistry_answer.txt",
        mimetype: "text/plain",
        caption: "📄 Chemistry Answer"
      }, {
        quoted: _0x26f920
      });
    } else {
      await _0x53a5a5(_0x1b0831);
    }
    await _0x21a74b("✅");
  } catch (_0x3b0bbb) {
    await _0x21a74b("❌");
    await _0x53a5a5("❌ " + _0x3b0bbb.message);
  }
};