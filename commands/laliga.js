'use strict';

const axios = require("axios");
const API_URL = "https://api.princetechn.com/api/football/laliga/standings?apikey=prince";
const TIMEOUT = 15000;
function formatTeamName(_0x1878a8) {
  const _0x4fb3ee = {
    "FC Barcelona": "Barcelona",
    "Club Atlético de Madrid": "Atlético Madrid",
    "Real Madrid CF": "Real Madrid",
    "Real Betis Balompié": "Real Betis",
    "Real Sociedad de Fútbol": "Real Sociedad",
    "Sevilla FC": "Sevilla",
    "Deportivo Alavés": "Alavés",
    "RC Celta de Vigo": "Celta Vigo",
    "RC Deportivo La Coruña": "Deportivo",
    "CA Osasuna": "Osasuna",
    "Real Racing Club de Santander": "Racing",
    "Levante UD": "Levante",
    "Elche CF": "Elche",
    "Villarreal CF": "Villarreal",
    "Athletic Club": "Athletic Club",
    "Getafe CF": "Getafe",
    "Rayo Vallecano de Madrid": "Rayo Vallecano",
    "RCD Espanyol de Barcelona": "Espanyol",
    "Valencia CF": "Valencia",
    "Málaga CF": "Málaga"
  };
  let _0x298352 = _0x4fb3ee[_0x1878a8] || _0x1878a8.replace(/ FC| CF| UD| CA| RC| RCD/g, "").trim();
  return _0x298352.substring(0, 16).padEnd(16, " ");
}
module.exports = async _0x394426 => {
  const {
    sock: _0x42d24b,
    msg: _0x23ad5d,
    jid: _0xd6f18f,
    reply: _0x105cae,
    react: _0x56de4a,
    prefix: _0x50db94,
    command: _0x5b59c0
  } = _0x394426;
  const _0x532561 = _0x50db94 === "none" || _0x50db94 === "" || _0x50db94 == null ? "" : _0x50db94;
  const _0x30864c = "" + _0x532561 + _0x5b59c0;
  await _0x56de4a("⏳");
  try {
    const {
      data: _0x1d7d3c
    } = await axios.get(API_URL, {
      timeout: TIMEOUT
    });
    const _0x231c10 = _0x1d7d3c?.result?.standings;
    if (!_0x231c10 || _0x231c10.length === 0) {
      throw new Error("No standings data found.");
    }
    let _0x331253 = "```\n";
    _0x331253 += "#  Team             P  W  D  L  GD  Pts\n";
    _0x331253 += "────────────────────────────────────────\n";
    _0x231c10.forEach((_0x1e34c0, _0x3389c3) => {
      const _0x20c6f2 = formatTeamName(_0x1e34c0.team);
      const _0x54db03 = String(_0x3389c3 + 1).padStart(2, " ");
      const _0x53c2a2 = String(_0x1e34c0.played).padStart(2, " ");
      const _0x5ea008 = String(_0x1e34c0.won).padStart(2, " ");
      const _0x337813 = String(_0x1e34c0.draw).padStart(2, " ");
      const _0x594558 = String(_0x1e34c0.lost).padStart(2, " ");
      const _0x64124e = String(_0x1e34c0.goalDifference).padStart(3, " ");
      const _0x20b894 = String(_0x1e34c0.points).padStart(2, " ");
      _0x331253 += _0x54db03 + " " + _0x20c6f2 + " " + _0x53c2a2 + " " + _0x5ea008 + " " + _0x337813 + " " + _0x594558 + " " + _0x64124e + " " + _0x20b894 + "\n";
    });
    _0x331253 += "```\n";
    _0x331253 += "🟢 UCL  |  🔵 UEL  |  🟠 UECL  |  🔴 Relegation";
    await _0x56de4a("✅");
    setTimeout(() => {
      _0x42d24b.sendMessage(_0xd6f18f, {
        react: {
          text: "",
          key: _0x23ad5d.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x105cae("🇪🇸 *LA LIGA TABLE*\n\n" + _0x331253, {
      quoted: _0x23ad5d
    });
  } catch (_0x3f6790) {
    console.error("[LALIGA_TABLE]", _0x3f6790.message);
    await _0x56de4a("❌");
    return _0x105cae("❌ Failed to fetch La Liga standings.\n_" + _0x3f6790.message + "_");
  }
};