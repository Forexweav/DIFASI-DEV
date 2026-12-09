const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x3e013b => {
  const {
    args: _0x5e8e9c,
    reply: _0x578277,
    react: _0x23c871,
    sock: _0x540b60,
    msg: _0xba8633,
    jid: _0x11ed2a,
    prefix: _0xbe301e
  } = _0x3e013b;
  const _0x169bb8 = _0x5e8e9c.join(" ").trim();
  if (!_0x169bb8) {
    return _0x578277("❌ Usage: " + _0xbe301e + "physics <question>\nExample: " + _0xbe301e + "physics what is newton law of motion");
  }
  const _0x6382d6 = config.botName || defaults.botName || "DIFASI BOT";
  await _0x23c871("⚛️");
  try {
    const _0x1db5c4 = await fetchEduData("/physics", _0x169bb8);
    let _0x54f265 = _0x1db5c4.replace(/\*\*/g, "*") + ("\n> _Powered by " + _0x6382d6 + "_");
    if (_0x54f265.length > 3500) {
      const _0x20cfc6 = Buffer.from(_0x54f265, "utf8");
      await _0x540b60.sendMessage(_0x11ed2a, {
        document: _0x20cfc6,
        fileName: "physics_answer.txt",
        mimetype: "text/plain",
        caption: "📄 Physics Answer"
      }, {
        quoted: _0xba8633
      });
    } else {
      await _0x578277(_0x54f265);
    }
    await _0x23c871("✅");
  } catch (_0x28b299) {
    await _0x23c871("❌");
    await _0x578277("❌ " + _0x28b299.message);
  }
};