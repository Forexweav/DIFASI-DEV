const {
  getFixtures,
  LEAGUE_CODES
} = require("../lib/football");
module.exports = async _0x438794 => {
  const {
    reply: _0x5a40d6,
    args: _0x48871c
  } = _0x438794;
  let _0x39c04c = _0x48871c[0]?.toLowerCase();
  if (!_0x39c04c || !LEAGUE_CODES[_0x39c04c]) {
    return _0x5a40d6("Usage: .fixtures <league>\nExample: .fixtures pl");
  }
  _0x39c04c = LEAGUE_CODES[_0x39c04c];
  try {
    const _0x22b2ce = await getFixtures(_0x39c04c, 10);
    let _0x3e3769 = "╭───────────────━⊷\n";
    _0x3e3769 += "┃ 📅 *" + _0x22b2ce.competition.name + " Fixtures*\n";
    _0x3e3769 += "╰───────────────━⊷\n\n";
    _0x22b2ce.matches.slice(0, 12).forEach(_0x4f389d => {
      _0x3e3769 += "┃ " + _0x4f389d.homeTeam.name + " vs " + _0x4f389d.awayTeam.name + "\n";
      _0x3e3769 += "┃ " + _0x4f389d.utcDate.slice(0, 16).replace("T", " ") + "\n\n";
    });
    await _0x5a40d6(_0x3e3769);
  } catch (_0x102234) {
    await _0x5a40d6("❌ Could not fetch fixtures.");
  }
};