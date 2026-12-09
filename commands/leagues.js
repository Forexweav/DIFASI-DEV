const {
  getLeagueList
} = require("../lib/football");
module.exports = async _0x2fa6bd => {
  const {
    reply: _0x5dd8b4
  } = _0x2fa6bd;
  try {
    const _0x14ea50 = await getLeagueList();
    let _0x3145d9 = "╭───────────────━⊷\n";
    _0x3145d9 += "┃ 🌍 *AVAILABLE LEAGUES*\n";
    _0x3145d9 += "╰───────────────━⊷\n\n";
    _0x14ea50.competitions.forEach(_0x18dbe3 => {
      _0x3145d9 += "┃ " + _0x18dbe3.area.name + " | *" + _0x18dbe3.name + "* (" + _0x18dbe3.code + ")\n";
    });
    await _0x5dd8b4(_0x3145d9);
  } catch (_0x1e16a6) {
    await _0x5dd8b4("❌ Failed to fetch leagues.");
  }
};