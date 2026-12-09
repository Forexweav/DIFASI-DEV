let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
module.exports = async _0x4ed30b => {
  const {
    reply: _0x3a2aa2,
    args: _0xd7f4c3
  } = _0x4ed30b;
  const _0xe85cf6 = _0xd7f4c3.join(" ").trim();
  if (!_0xe85cf6) {
    return _0x3a2aa2("🎥 *YouTube Search*\n\nUsage: *.yts* <search term>\n\nExample:\n*.yts* shape of you\n*.yts* latest afrobeats 2026");
  }
  await _0x3a2aa2("🔍 Searching YouTube for: *" + _0xe85cf6 + "*...");
  let _0x259d29 = [];
  try {
    const _0x26010e = await fetch("https://api.nexray.eu.cc/search/youtube?q=" + encodeURIComponent(_0xe85cf6), {
      headers: {
        "User-Agent": "VANGUARD-MD/1.0"
      }
    });
    const _0x447905 = await _0x26010e.json();
    if (_0x447905?.status && Array.isArray(_0x447905.result) && _0x447905.result.length) {
      _0x259d29 = _0x447905.result.slice(0, 6).map(_0x508dde => ({
        title: _0x508dde.title,
        author: {
          name: _0x508dde.channel || "Unknown"
        },
        timestamp: _0x508dde.duration || "—",
        views: _0x508dde.views || "—",
        url: _0x508dde.url || "https://www.youtube.com/watch?v=" + _0x508dde.id
      }));
    }
  } catch (_0x5ad290) {
    console.error("[YTS API ERROR]", _0x5ad290.message);
  }
  if (!_0x259d29.length && yts) {
    try {
      const _0x46aefe = await yts(_0xe85cf6);
      if (_0x46aefe.videos?.length) {
        _0x259d29 = _0x46aefe.videos.slice(0, 6).map(_0xffc667 => ({
          title: _0xffc667.title,
          author: {
            name: _0xffc667.author?.name || "Unknown"
          },
          timestamp: _0xffc667.timestamp || "—",
          views: typeof _0xffc667.views === "number" ? _0xffc667.views.toLocaleString() : _0xffc667.views || "—",
          url: _0xffc667.url
        }));
      }
    } catch (_0x233b66) {
      console.error("[YTS FALLBACK ERROR]", _0x233b66.message);
    }
  }
  if (!_0x259d29.length) {
    return _0x3a2aa2("❌ No results found on YouTube. API might be down, try again later.");
  }
  let _0x5c21e8 = "📽️ *YouTube Search Results*\n" + ("🔎 Query: *" + _0xe85cf6 + "*\n\n");
  _0x259d29.forEach((_0xc94a09, _0x1bb444) => {
    _0x5c21e8 += "*" + (_0x1bb444 + 1) + ".* " + _0xc94a09.title + "\n" + ("📽️ *Channel:* " + _0xc94a09.author.name + "\n") + ("🕰️ *Duration:* " + _0xc94a09.timestamp + "\n") + ("👀 *Views:* " + _0xc94a09.views + "\n") + ("🔗 *Link:* " + _0xc94a09.url + "\n\n");
  });
  _0x5c21e8 += "_Powered by DIFASI BOT_\nUse prefix video + link to dl 🔥";
  await _0x3a2aa2(_0x5c21e8);
};