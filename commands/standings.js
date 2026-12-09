const {
  getStandings,
  LEAGUE_CODES
} = require("../lib/football");
module.exports = async _0x3d11a4 => {
  const {
    reply: _0x142b71,
    args: _0x1ee294
  } = _0x3d11a4;
  let _0x3e99c8 = _0x1ee294[0]?.toLowerCase();
  if (!_0x3e99c8 || !LEAGUE_CODES[_0x3e99c8]) {
    return _0x142b71("Usage: .standings <league>\nExample: .standings pl  or  .standings laliga");
  }
  _0x3e99c8 = LEAGUE_CODES[_0x3e99c8];
  try {
    const _0x1d6e8c = await getStandings(_0x3e99c8);
    const _0x271e9b = _0x1d6e8c.standings[0].table;
    let _0x41b242 = "╭───────────────━⊷\n";
    _0x41b242 += "┃ 📊 *" + _0x1d6e8c.competition.name + " Standings*\n";
    _0x41b242 += "╰───────────────━⊷\n\n";
    _0x271e9b.slice(0, 10).forEach((_0x14440e, _0x2039a9) => {
      _0x41b242 += "┃ " + (_0x2039a9 + 1) + ". " + _0x14440e.team.name + " | " + _0x14440e.points + " pts (" + _0x14440e.playedGames + " games)\n";
    });
    await _0x142b71(_0x41b242);
  } catch (_0x400f13) {
    await _0x142b71("❌ Could not fetch standings.");
  }
};