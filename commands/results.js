const {
  getResults,
  LEAGUE_CODES
} = require("../lib/football");
module.exports = async _0x466a3a => {
  const {
    reply: _0x548bab,
    args: _0x80b09e
  } = _0x466a3a;
  let _0x5c6aad = _0x80b09e[0]?.toLowerCase();
  if (!_0x5c6aad || !LEAGUE_CODES[_0x5c6aad]) {
    return _0x548bab("Usage: .results <league>\nExample: .results pl");
  }
  _0x5c6aad = LEAGUE_CODES[_0x5c6aad];
  try {
    const _0x2902d9 = await getResults(_0x5c6aad);
    let _0x57eef2 = "╭───────────────━⊷\n";
    _0x57eef2 += "┃ 📜 *Recent Results - " + _0x2902d9.competition.name + "*\n";
    _0x57eef2 += "╰───────────────━⊷\n\n";
    _0x2902d9.matches.slice(0, 10).forEach(_0x418f45 => {
      _0x57eef2 += "┃ " + _0x418f45.homeTeam.name + " " + _0x418f45.score.fullTime.home + " - " + _0x418f45.score.fullTime.away + " " + _0x418f45.awayTeam.name + "\n";
    });
    await _0x548bab(_0x57eef2);
  } catch (_0x2ed6e6) {
    await _0x548bab("❌ Could not fetch results.");
  }
};