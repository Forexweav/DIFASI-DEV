const {
  fetchJSON
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x26aced => {
  const {
    args: _0x44a3e6,
    reply: _0x5ea329,
    react: _0x5cd890,
    prefix: _0x581fb5,
    fromGroup: _0x48dd71,
    isOwner: _0x789a55,
    isSudo: _0xb7e147,
    sock: _0xf56775,
    jid: _0x3ffb7d,
    sender: _0x9a7d79
  } = _0x26aced;
  if (_0x48dd71 && !_0x789a55 && !_0xb7e147) {
    const _0x41dcca = await isSenderAdmin(_0xf56775, _0x3ffb7d, _0x9a7d79).catch(() => false);
    if (!_0x41dcca) {
      return _0x5ea329("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  const _0x283b40 = _0x44a3e6.join(" ").trim();
  if (!_0x283b40) {
    return _0x5ea329("🎬 Usage: " + _0x581fb5 + "xnsearch <query>\nExample: " + _0x581fb5 + "xnsearch porn");
  }
  await _0x5cd890("🔍");
  try {
    const _0x5b52f5 = await fetchJSON("/search/xnxx", _0x283b40);
    if (!Array.isArray(_0x5b52f5) || _0x5b52f5.length === 0) {
      return _0x5ea329("🎬 No Xnxx videos found.");
    }
    let _0x41a01d = "🔞 *Xnxx Search Results*\n\n";
    _0x5b52f5.slice(0, 5).forEach((_0x2612ca, _0x5b3e0e) => {
      _0x41a01d += _0x5b3e0e + 1 + ". *" + _0x2612ca.title + "*\n🔗 " + _0x2612ca.link + "\n\n";
    });
    _0x41a01d += "📥 Use " + _0x581fb5 + "xxdl <url> to download.\n> _Powered by DIFASI BOT_";
    if (_0x41a01d.length > 3500) {
      _0x41a01d = _0x41a01d.substring(0, 3400) + "...";
    }
    await _0x5ea329(_0x41a01d);
    await _0x5cd890("✅");
  } catch (_0x42d980) {
    await _0x5cd890("❌");
    await _0x5ea329("❌ " + _0x42d980.message);
  }
};