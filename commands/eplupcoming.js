'use strict';

const axios = require("axios");
const API_URL = "https://api.princetechn.com/api/football/epl/upcoming?apikey=prince";
const TIMEOUT = 15000;
module.exports = async _0x402d04 => {
  const {
    sock: _0x50eb09,
    msg: _0x22aa4e,
    jid: _0x234966,
    reply: _0x3f3260,
    react: _0x1d8ff1,
    prefix: _0x4a35eb,
    command: _0x54e940
  } = _0x402d04;
  const _0x185e24 = _0x4a35eb === "none" || _0x4a35eb === "" || _0x4a35eb == null ? "" : _0x4a35eb;
  const _0x2d2a94 = "" + _0x185e24 + _0x54e940;
  await _0x1d8ff1("⏳");
  try {
    const {
      data: _0x234bf0
    } = await axios.get(API_URL, {
      timeout: TIMEOUT
    });
    const _0x2f455b = _0x234bf0?.result?.upcomingMatches;
    if (!_0x2f455b || _0x2f455b.length === 0) {
      throw new Error("No upcoming fixtures found.");
    }
    const _0x4c4c13 = {};
    _0x2f455b.forEach(_0x12d52b => {
      const _0x2bf583 = _0x12d52b.matchday || "TBA";
      if (!_0x4c4c13[_0x2bf583]) {
        _0x4c4c13[_0x2bf583] = [];
      }
      _0x4c4c13[_0x2bf583].push(_0x12d52b);
    });
    let _0x3811df = "⚽ *PREMIER LEAGUE FIXTURES*\n\n";
    let _0x1976fc = 0;
    const _0x5cfb05 = Object.keys(_0x4c4c13).sort((_0x2b614f, _0x42b6c6) => _0x2b614f - _0x42b6c6);
    for (const _0x369df1 of _0x5cfb05) {
      _0x3811df += "🗓️ *Matchday " + _0x369df1 + "*\n";
      for (const _0x3e38b2 of _0x4c4c13[_0x369df1]) {
        if (_0x1976fc >= 10) {
          break;
        }
        const _0x686be = _0x3e38b2.homeTeam.replace(/ FC| AFC| & Hove Albion/g, "");
        const _0x162bda = _0x3e38b2.awayTeam.replace(/ FC| AFC| & Hove Albion/g, "");
        let _0x5b84f6 = _0x3e38b2.date;
        try {
          const [_0x47eee0, _0x1e0e1f] = _0x3e38b2.date.split(", ");
          const [_0x358523, _0x4d2f60, _0x1e704d] = _0x47eee0.split("/");
          const _0x1b7dc6 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
          const _0x4b9909 = _0x1b7dc6[parseInt(_0x358523) - 1];
          const _0x4b42dd = _0x1e0e1f.replace(":00 ", " ").replace(":00 ", " ");
          _0x5b84f6 = _0x4d2f60 + " " + _0x4b9909 + ", " + _0x4b42dd;
        } catch (_0x3dfb6e) {}
        _0x3811df += "• *" + _0x686be + "* vs *" + _0x162bda + "*\n";
        _0x3811df += "  ⏰ " + _0x5b84f6 + "\n";
        _0x1976fc++;
      }
      if (_0x1976fc >= 10) {
        _0x3811df += "\n_...and more on the API_\n";
        break;
      }
      _0x3811df += "\n";
    }
    _0x3811df += "_Note: Times are based on provider (UK Time)_";
    await _0x1d8ff1("✅");
    setTimeout(() => {
      _0x50eb09.sendMessage(_0x234966, {
        react: {
          text: "",
          key: _0x22aa4e.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x3f3260(_0x3811df, {
      quoted: _0x22aa4e
    });
  } catch (_0x5e9d50) {
    console.error("[EPL_UPCOMING]", _0x5e9d50.message);
    await _0x1d8ff1("❌");
    return _0x3f3260("❌ Failed to fetch upcoming fixtures.\n_" + _0x5e9d50.message + "_");
  }
};