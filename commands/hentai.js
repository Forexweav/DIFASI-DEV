const {
  fetchJSON,
  downloadVideo,
  sendVideo
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x195d13 => {
  const {
    args: _0x122144,
    reply: _0x32a8aa,
    react: _0x2a2235,
    prefix: _0x23de2e,
    fromGroup: _0x306b06,
    isOwner: _0x5f0a48,
    isSudo: _0x57687a,
    sock: _0x12a649,
    jid: _0x314654,
    sender: _0x518b6a
  } = _0x195d13;
  if (_0x306b06 && !_0x5f0a48 && !_0x57687a) {
    const _0x3188c8 = await isSenderAdmin(_0x12a649, _0x314654, _0x518b6a).catch(() => false);
    if (!_0x3188c8) {
      return _0x32a8aa("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  await _0x2a2235("🔍");
  try {
    const _0x35db3e = await fetchJSON("/dl/hentaivid");
    if (!Array.isArray(_0x35db3e) || _0x35db3e.length === 0) {
      return _0x32a8aa("🔞 No Chitinkai videos found.");
    }
    let _0x2bddee = "🔞 *Hentai Videos*\n\n";
    _0x35db3e.slice(0, 5).forEach((_0x123cc1, _0x2696fa) => {
      _0x2bddee += _0x2696fa + 1 + ". *" + _0x123cc1.title + "*\n📁 " + _0x123cc1.category + " | 👁 " + _0x123cc1.views_count + " views\n🔗 " + _0x123cc1.link + "\n\n";
    });
    _0x2bddee += "📥 Use " + _0x23de2e + "hentaidl <index> to download.\n> _Powered by DIFASI BOT_";
    if (_0x2bddee.length > 3500) {
      _0x2bddee = _0x2bddee.substring(0, 3400) + "...";
    }
    await _0x32a8aa(_0x2bddee);
    await _0x2a2235("✅");
  } catch (_0x1367c1) {
    await _0x2a2235("❌");
    await _0x32a8aa("❌ " + _0x1367c1.message);
  }
};