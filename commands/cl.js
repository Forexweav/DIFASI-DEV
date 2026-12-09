const {
  getStandings
} = require("../lib/football");
module.exports = async _0x212d97 => {
  const {
    reply: _0x3127a0
  } = _0x212d97;
  try {
    const _0x2e6af1 = await getStandings("CL");
    let _0x29d065 = "⚽ *CHAMPIONS LEAGUE TABLE*\n\n";
    _0x2e6af1.standings[0].table.slice(0, 8).forEach((_0x221392, _0x145359) => {
      _0x29d065 += _0x145359 + 1 + ". " + _0x221392.team.shortName + " — " + _0x221392.points + " pts\n";
    });
    await _0x3127a0(_0x29d065.trim());
  } catch (_0x592e5c) {
    await _0x3127a0("❌ Could not load CL table.");
  }
};