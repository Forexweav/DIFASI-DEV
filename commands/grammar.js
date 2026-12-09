const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x31c18a => {
  const {
    args: _0x244d9c,
    reply: _0x1837c1,
    react: _0x4891fa,
    prefix: _0x1daa43
  } = _0x31c18a;
  const _0x4a608d = _0x244d9c.join(" ").trim();
  if (!_0x4a608d) {
    return _0x1837c1("❌ Usage: " + _0x1daa43 + "grammar <sentence>\nExample: " + _0x1daa43 + "grammar womens too many in here");
  }
  const _0x59c01a = config.botName || defaults.botName || "DIFASI BOT";
  await _0x4891fa("📝");
  try {
    const _0x5a6638 = await fetchEduData("/grammarcheck", _0x4a608d);
    const _0x5c21cf = _0x5a6638.recommendations || [];
    let _0x56343e = "📝 *Grammar Check*\n";
    _0x5c21cf.forEach(_0x4cb3c1 => {
      if (_0x4cb3c1.type === "spelling-fix" || _0x4cb3c1.type === "syntax-fix") {
        _0x56343e += "\n🔧 *" + _0x4cb3c1.textToFix + "* → *" + _0x4cb3c1.fixedText + "*";
      } else {
        _0x56343e += "\n💡 " + _0x4cb3c1.adviceText;
      }
    });
    _0x56343e += "\n📊 Scores: " + ("Grammar: " + _0x5a6638.scores0_100.grammar + ", ") + ("Style: " + _0x5a6638.scores0_100.style + "\n") + ("> _Powered by " + _0x59c01a + "_");
    await _0x1837c1(_0x56343e);
    await _0x4891fa("✅");
  } catch (_0x14d997) {
    await _0x4891fa("❌");
    await _0x1837c1("❌ " + _0x14d997.message);
  }
};