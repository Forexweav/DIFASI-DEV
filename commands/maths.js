const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x4c6e4b => {
  const {
    args: _0x8214d8,
    reply: _0xf033dc,
    react: _0x4572f3,
    prefix: _0x3cff24
  } = _0x4c6e4b;
  const _0xab260d = _0x8214d8.join(" ").trim();
  if (!_0xab260d) {
    return _0xf033dc("❌ Usage: " + _0x3cff24 + "maths <problem>\nExample: " + _0x3cff24 + "maths 1+1");
  }
  const _0x47433f = config.botName || defaults.botName || "DIFASI BOT";
  await _0x4572f3("🧮");
  try {
    const _0x58d961 = await fetchEduData("/maths", _0xab260d);
    let _0xeb38c8 = _0x58d961.replace(/\*\*/g, "*") + ("\n> _Powered by " + _0x47433f + "_");
    await _0xf033dc(_0xeb38c8);
    await _0x4572f3("✅");
  } catch (_0x1a2b6f) {
    await _0x4572f3("❌");
    await _0xf033dc("❌ " + _0x1a2b6f.message);
  }
};