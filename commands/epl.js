'use strict';

const axios = require("axios");
const API_URL = "https://api.princetechn.com/api/football/epl/standings?apikey=prince";
const TIMEOUT = 15000;
module.exports = async _0x4fd54e => {
  const {
    sock: _0x3f801b,
    msg: _0x298358,
    jid: _0x2fb26b,
    reply: _0x20f073,
    react: _0x1ccf56,
    prefix: _0x392c5c,
    command: _0x344fd4
  } = _0x4fd54e;
  const _0x3da94b = _0x392c5c === "none" || _0x392c5c === "" || _0x392c5c == null ? "" : _0x392c5c;
  const _0x475819 = "" + _0x3da94b + _0x344fd4;
  await _0x1ccf56("⏳");
  try {
    const {
      data: _0x308c1e
    } = await axios.get(API_URL, {
      timeout: TIMEOUT
    });
    const _0x106e20 = _0x308c1e?.result?.standings;
    if (!_0x106e20 || _0x106e20.length === 0) {
      throw new Error("No standings data found.");
    }
    let _0x5c120f = "```\n";
    _0x5c120f += "#  Team            P  W  D  L  GD  Pts\n";
    _0x5c120f += "────────────────────────────────────────\n";
    _0x106e20.forEach((_0x195e99, _0x29c458) => {
      let _0x5d3e4f = _0x195e99.team.replace(/ FC| AFC| & Hove Albion/g, "").substring(0, 15).padEnd(15, " ");
      const _0x363ba5 = String(_0x29c458 + 1).padStart(2, " ");
      const _0x26f185 = String(_0x195e99.played).padStart(2, " ");
      const _0x81ada3 = String(_0x195e99.won).padStart(2, " ");
      const _0x18d247 = String(_0x195e99.draw).padStart(2, " ");
      const _0x1bdfd8 = String(_0x195e99.lost).padStart(2, " ");
      const _0x2b9cb6 = String(_0x195e99.goalDifference).padStart(3, " ");
      const _0x4f2ff3 = String(_0x195e99.points).padStart(2, " ");
      let _0x125cda = "  ";
      if (_0x29c458 < 4) {
        _0x125cda = "🟢";
      } else if (_0x29c458 === 4) {
        _0x125cda = "🔵";
      } else if (_0x29c458 >= 17) {
        _0x125cda = "🔴";
      }
      let _0x375ac4 = "  ";
      if (_0x29c458 < 4) {
        _0x375ac4 = "🟢";
      } else if (_0x29c458 >= 17) {
        _0x375ac4 = "🔴";
      }
      _0x5c120f += _0x363ba5 + " " + _0x5d3e4f + " " + _0x26f185 + " " + _0x81ada3 + " " + _0x18d247 + " " + _0x1bdfd8 + " " + _0x2b9cb6 + " " + _0x4f2ff3 + "\n";
    });
    _0x5c120f += "```\n";
    _0x5c120f += "🟢 UCL  |  🔵 UEL  |  🔴 Relegation";
    await _0x1ccf56("✅");
    setTimeout(() => {
      _0x3f801b.sendMessage(_0x2fb26b, {
        react: {
          text: "",
          key: _0x298358.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x20f073("⚽ *PREMIER LEAGUE TABLE*\n\n" + _0x5c120f, {
      quoted: _0x298358
    });
  } catch (_0x3ad83a) {
    console.error("[EPL_TABLE]", _0x3ad83a.message);
    await _0x1ccf56("❌");
    return _0x20f073("❌ Failed to fetch EPL standings.\n_" + _0x3ad83a.message + "_");
  }
};