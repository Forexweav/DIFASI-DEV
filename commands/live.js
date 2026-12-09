const {
  getLiveMatches
} = require("../lib/football");
module.exports = async _0x4311ef => {
  const {
    reply: _0x48d2ac
  } = _0x4311ef;
  try {
    const _0x9357bf = await getLiveMatches();
    if (!_0x9357bf.matches || _0x9357bf.matches.length === 0) {
      return _0x48d2ac("✅ No live matches right now.");
    }
    let _0x518bb5 = "╭───────────────━⊷\n";
    _0x518bb5 += "┃ ⚽ *LIVE MATCHES*\n";
    _0x518bb5 += "╰───────────────━⊷\n\n";
    _0x9357bf.matches.forEach(_0x5c290d => {
      _0x518bb5 += "┃ " + _0x5c290d.homeTeam.name + " " + (_0x5c290d.score.fullTime.home ?? "-") + " - " + (_0x5c290d.score.fullTime.away ?? "-") + " " + _0x5c290d.awayTeam.name + "\n";
      _0x518bb5 += "┃ " + _0x5c290d.competition.name + "\n\n";
    });
    await _0x48d2ac(_0x518bb5);
  } catch (_0x2a522c) {
    await _0x48d2ac("❌ Could not fetch live scores.");
  }
};