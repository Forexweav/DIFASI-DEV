const {
  getStandings
} = require("../lib/football");
module.exports = async _0x2079ba => {
  const {
    reply: _0xd28d4
  } = _0x2079ba;
  try {
    const _0xc72dcf = await getStandings("BL1");
    let _0x535404 = "🇩🇪 *BUNDESLIGA TABLE*\n\n";
    _0xc72dcf.standings[0].table.slice(0, 10).forEach((_0x441829, _0x1af483) => {
      _0x535404 += _0x1af483 + 1 + ". " + _0x441829.team.shortName + " — " + _0x441829.points + " pts\n";
    });
    await _0xd28d4(_0x535404.trim());
  } catch (_0x39faa4) {
    await _0xd28d4("❌ Could not load Bundesliga table.");
  }
};