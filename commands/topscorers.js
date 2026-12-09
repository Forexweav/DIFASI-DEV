const {
  getTopScorers,
  LEAGUE_CODES
} = require("../lib/football");
module.exports = async _0x95edfc => {
  const {
    reply: _0x22f3a0,
    args: _0x5016b5
  } = _0x95edfc;
  let _0x5ddd31 = _0x5016b5[0]?.toLowerCase();
  if (!_0x5ddd31 || !LEAGUE_CODES[_0x5ddd31]) {
    return _0x22f3a0("Usage: .topscorers <league>\nExample: .topscorers pl");
  }
  _0x5ddd31 = LEAGUE_CODES[_0x5ddd31];
  try {
    const _0x5bfcfe = await getTopScorers(_0x5ddd31);
    let _0x551369 = "╭───────────────━⊷\n";
    _0x551369 += "┃ 🔥 *Top Scorers - " + _0x5bfcfe.competition.name + "*\n";
    _0x551369 += "╰───────────────━⊷\n\n";
    _0x5bfcfe.scorers.slice(0, 10).forEach((_0x27c14a, _0x10c1be) => {
      _0x551369 += "┃ " + (_0x10c1be + 1) + ". " + _0x27c14a.player.name + " (" + _0x27c14a.team.shortName + ") - " + _0x27c14a.goals + " goals\n";
    });
    await _0x22f3a0(_0x551369);
  } catch (_0x40ab21) {
    await _0x22f3a0("❌ Could not fetch top scorers.");
  }
};