const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x2c2e59 => {
  const {
    args: _0x256677,
    reply: _0x527247,
    react: _0x1e280d,
    prefix: _0x698b7b
  } = _0x2c2e59;
  const _0x1a7696 = _0x256677.join(" ").trim();
  if (!_0x1a7696) {
    return _0x527247("❌ Usage: " + _0x698b7b + "booksearch <title or author>\nExample: " + _0x698b7b + "booksearch a doll's house");
  }
  const _0x433947 = config.botName || defaults.botName || "DIFASI BOT";
  await _0x1e280d("📚");
  try {
    const _0x4f235e = await fetchEduData("/booksearch", _0x1a7696);
    if (!Array.isArray(_0x4f235e) || _0x4f235e.length === 0) {
      return _0x527247("📚 No books found.");
    }
    let _0x2cea34 = "📚 *Book Search Results*\n";
    _0x4f235e.slice(0, 3).forEach(_0x4636ed => {
      _0x2cea34 += "\n📖 *" + _0x4636ed.title + "* by " + (_0x4636ed.authors?.map(_0x54e8f6 => _0x54e8f6.name).join(", ") || "Unknown") + "\n" + ("   ID: " + _0x4636ed.id + " | Downloads: " + _0x4636ed.downloadCount + "\n") + ("   Summary: " + (_0x4636ed.summary || "").replace(/&#39;/g, "'").substring(0, 200) + "...\n");
    });
    _0x2cea34 += "\n> _Use " + _0x698b7b + "bookid <id> to get the full text._\n> _Powered by " + _0x433947 + "_";
    if (_0x2cea34.length > 3500) {
      _0x2cea34 = _0x2cea34.substring(0, 3400) + "...";
    }
    await _0x527247(_0x2cea34);
    await _0x1e280d("✅");
  } catch (_0x4fe28f) {
    await _0x1e280d("❌");
    await _0x527247("❌ " + _0x4fe28f.message);
  }
};