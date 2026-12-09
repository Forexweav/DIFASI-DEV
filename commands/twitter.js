const fetch = require("node-fetch");
module.exports = async _0x131c9b => {
  const {
    sock: _0x96aab8,
    msg: _0x101768,
    args: _0x2d78a1,
    prefix: _0x4a8619
  } = _0x131c9b;
  const _0x39eda1 = _0x2d78a1[0];
  if (!_0x39eda1) {
    return _0x131c9b.reply("📥 *Twitter Downloader*\n\nUsage: " + _0x4a8619 + "twitter <url>\nExample: " + _0x4a8619 + "twitter https://twitter.com/...");
  }
  try {
    const _0x24a08b = "https://apiskeith2-production-3020.up.railway.app/download/twitter?url=" + encodeURIComponent(_0x39eda1);
    const _0x197bb9 = await fetch(_0x24a08b);
    const _0x516296 = await _0x197bb9.json();
    if (!_0x516296.status || !_0x516296.result) {
      throw new Error("Failed to fetch video");
    }
    await _0x96aab8.sendMessage(_0x101768.key.remoteJid, {
      video: {
        url: _0x516296.result
      },
      caption: "🎬 *Twitter Video*\n🔗 " + _0x39eda1
    }, {
      quoted: _0x101768
    });
  } catch (_0x518293) {
    _0x131c9b.reply("❌ Could not download that Twitter video. Make sure the link is correct.");
  }
};