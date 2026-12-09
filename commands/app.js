const fetch = require("node-fetch");
module.exports = async _0x55d0e0 => {
  const {
    sock: _0x5299f8,
    msg: _0x25b7d1,
    args: _0x533931,
    prefix: _0x4cf70a
  } = _0x55d0e0;
  const _0x14d35d = _0x533931.join(" ").trim();
  if (!_0x14d35d) {
    return _0x55d0e0.reply("📱 *App Search*\n\nUsage: " + _0x4cf70a + "app <app name>\nExample: " + _0x4cf70a + "app xender");
  }
  try {
    const _0x4bd217 = "https://apiskeith2-production-3020.up.railway.app/search/aptoide?q=" + encodeURIComponent(_0x14d35d);
    const _0x40eae5 = await fetch(_0x4bd217);
    const _0x23684b = await _0x40eae5.json();
    if (!_0x23684b.status || !_0x23684b.result?.datalist?.list?.length) {
      throw new Error("No apps found");
    }
    const _0x42c13a = _0x23684b.result.datalist.list[0];
    const {
      name: _0x2b4aee,
      size: _0x296c5e,
      icon: _0x54e627,
      file: _0x5627a7,
      stats: _0xf91773
    } = _0x42c13a;
    const _0x2abd97 = _0x5627a7?.vername || "unknown";
    const _0x799847 = _0xf91773?.downloads ? _0xf91773.downloads.toLocaleString() : "N/A";
    const _0xe7ec12 = _0x5627a7?.path || _0x5627a7?.path_alt || "";
    const _0x1f38d6 = "📱 *" + _0x2b4aee + "*\n\n📦 *Version:* " + _0x2abd97 + "\n📏 *Size:* " + (_0x296c5e / 1000000).toFixed(1) + " MB\n⬇️ *Downloads:* " + _0x799847 + "\n🔗 *Download:* " + _0xe7ec12;
    await _0x5299f8.sendMessage(_0x25b7d1.key.remoteJid, {
      image: {
        url: _0x54e627
      },
      caption: _0x1f38d6
    }, {
      quoted: _0x25b7d1
    });
  } catch (_0x24f4a2) {
    _0x55d0e0.reply("❌ App not found. Try another search term.");
  }
};