const {
  getStandings
} = require("../lib/football");
module.exports = async _0x1b4b91 => {
  const {
    reply: _0x42f79c
  } = _0x1b4b91;
  try {
    const _0x2c1ed4 = await getStandings("SA");
    let _0x31ffc9 = "╭───────────────━⊷\n┃ 🇮🇹 *SERIE A TABLE*\n╰───────────────━⊷\n\n";
    _0x2c1ed4.standings[0].table.slice(0, 10).forEach((_0x348b93, _0x5d2830) => _0x31ffc9 += "┃ " + (_0x5d2830 + 1) + ". " + _0x348b93.team.shortName + " — " + _0x348b93.points + " pts\n");
    await _0x42f79c(_0x31ffc9);
  } catch (_0x51afe0) {
    await _0x42f79c("❌ Could not load Serie A table.");
  }
};