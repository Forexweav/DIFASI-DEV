const {
  fetchJSON
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x469155 => {
  const {
    args: _0x55a1fb,
    reply: _0x4bd552,
    react: _0x3733dd,
    prefix: _0x568ced,
    fromGroup: _0x45c6ec,
    isOwner: _0x29964e,
    isSudo: _0x26e1ea,
    sock: _0x47e139,
    jid: _0x337396,
    sender: _0x8d2732
  } = _0x469155;
  if (_0x45c6ec && !_0x29964e && !_0x26e1ea) {
    const _0x5abcf3 = await isSenderAdmin(_0x47e139, _0x337396, _0x8d2732).catch(() => false);
    if (!_0x5abcf3) {
      return _0x4bd552("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  const _0x2e22c3 = _0x55a1fb.join(" ").trim();
  if (!_0x2e22c3) {
    return _0x4bd552("🎥 Usage: " + _0x568ced + "xxsearch <query>\nExample: " + _0x568ced + "xxsearch porn");
  }
  await _0x3733dd("🔍");
  try {
    const _0x32aff6 = await fetchJSON("/search/xvideos", _0x2e22c3);
    if (!Array.isArray(_0x32aff6) || _0x32aff6.length === 0) {
      return _0x4bd552("🎥 No videos found.");
    }
    let _0x51180e = "🎬 *XxVideo Search Results*\n\n";
    _0x32aff6.slice(0, 5).forEach((_0x3145bd, _0x2b0419) => {
      _0x51180e += _0x2b0419 + 1 + ". *" + _0x3145bd.title + "*\n";
      _0x51180e += "⏱ " + _0x3145bd.duration + " | 🔗 " + _0x3145bd.url + "\n\n";
    });
    _0x51180e += "📥 Use " + _0x568ced + "xxdl <url> to download.\n> _Powered by DIFASI BOT_";
    if (_0x51180e.length > 3500) {
      _0x51180e = _0x51180e.substring(0, 3400) + "...";
    }
    await _0x4bd552(_0x51180e);
    await _0x3733dd("✅");
  } catch (_0x57e105) {
    await _0x3733dd("❌");
    await _0x4bd552("❌ " + _0x57e105.message);
  }
};