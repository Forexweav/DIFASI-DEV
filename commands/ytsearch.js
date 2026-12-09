let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
module.exports = async _0x30de22 => {
  const {
    reply: _0x277892,
    args: _0x23b791
  } = _0x30de22;
  const _0x28c27f = _0x23b791.join(" ").trim();
  if (!_0x28c27f) {
    return _0x277892("🎥 *YouTube Search*\n\nUsage: *.youtubesearch* <search term>\n\nExample:\n*. youtubesearch* shape of you\n*. youtubesearch* latest afrobeats 2026");
  }
  await _0x277892("🔍 Searching YouTube for: *" + _0x28c27f + "*...");
  let _0x7dfe34 = [];
  try {
    const _0x540181 = await fetch("https://api.nexray.eu.cc/search/youtube?q=" + encodeURIComponent(_0x28c27f), {
      headers: {
        "User-Agent": "VANGUARD-MD/1.0"
      }
    });
    const _0x13a8d6 = await _0x540181.json();
    if (_0x13a8d6?.status && Array.isArray(_0x13a8d6.result) && _0x13a8d6.result.length) {
      _0x7dfe34 = _0x13a8d6.result.slice(0, 6).map(_0x4d5974 => ({
        title: _0x4d5974.title,
        author: {
          name: _0x4d5974.channel || "Unknown"
        },
        timestamp: _0x4d5974.duration || "—",
        views: _0x4d5974.views || "—",
        url: _0x4d5974.url || "https://www.youtube.com/watch?v=" + _0x4d5974.id
      }));
    }
  } catch (_0x4b78f1) {
    console.error("[YTS API ERROR]", _0x4b78f1.message);
  }
  if (!_0x7dfe34.length && yts) {
    try {
      const _0x1785c9 = await yts(_0x28c27f);
      if (_0x1785c9.videos?.length) {
        _0x7dfe34 = _0x1785c9.videos.slice(0, 6).map(_0x50f9ca => ({
          title: _0x50f9ca.title,
          author: {
            name: _0x50f9ca.author?.name || "Unknown"
          },
          timestamp: _0x50f9ca.timestamp || "—",
          views: typeof _0x50f9ca.views === "number" ? _0x50f9ca.views.toLocaleString() : _0x50f9ca.views || "—",
          url: _0x50f9ca.url
        }));
      }
    } catch (_0x15c333) {
      console.error("[YTS FALLBACK ERROR]", _0x15c333.message);
    }
  }
  if (!_0x7dfe34.length) {
    return _0x277892("❌ No results found on YouTube. API might be down, try again later.");
  }
  let _0x228373 = "📽️ *YouTube Search Results*\n" + ("🔎 Query: *" + _0x28c27f + "*\n\n");
  _0x7dfe34.forEach((_0xb676ed, _0x1d46a9) => {
    _0x228373 += "*" + (_0x1d46a9 + 1) + ".* " + _0xb676ed.title + "\n" + ("📽️ *Channel:* " + _0xb676ed.author.name + "\n") + ("🕰️ *Duration:* " + _0xb676ed.timestamp + "\n") + ("👀 *Views:* " + _0xb676ed.views + "\n") + ("🔗 *Link:* " + _0xb676ed.url + "\n\n");
  });
  _0x228373 += "_Powered by DIFASI BOT_\nUse prefix video + link to dl 🔥";
  await _0x277892(_0x228373);
};