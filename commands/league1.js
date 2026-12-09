const {
  getStandings
} = require("../lib/football");
module.exports = async _0x11d112 => {
  const {
    reply: _0x533c4d
  } = _0x11d112;
  try {
    const _0x4e3121 = await getStandings("FL1");
    let _0x6ff0ba = "╭───────────────━⊷\n┃ 🇫🇷 *LIGUE 1 TABLE*\n╰───────────────━⊷\n\n";
    _0x4e3121.standings[0].table.slice(0, 10).forEach((_0x854a3a, _0xef0772) => _0x6ff0ba += "┃ " + (_0xef0772 + 1) + ". " + _0x854a3a.team.shortName + " — " + _0x854a3a.points + " pts\n");
    await _0x533c4d(_0x6ff0ba);
  } catch (_0x5284f6) {
    await _0x533c4d("❌ Could not load Ligue 1 table.");
  }
};