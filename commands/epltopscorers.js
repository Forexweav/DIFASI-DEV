'use strict';

const axios = require("axios");
const API_URL = "https://api.princetechn.com/api/football/epl/scorers?apikey=prince";
const TIMEOUT = 15000;
module.exports = async _0xba9215 => {
  const {
    sock: _0xdce4a4,
    msg: _0x214c08,
    jid: _0x2ca7d9,
    reply: _0x283857,
    react: _0xf710ad,
    prefix: _0x1b0335,
    command: _0x12284d
  } = _0xba9215;
  const _0x35e9c7 = _0x1b0335 === "none" || _0x1b0335 === "" || _0x1b0335 == null ? "" : _0x1b0335;
  const _0x42e317 = "" + _0x35e9c7 + _0x12284d;
  await _0xf710ad("⏳");
  try {
    const {
      data: _0x545eb4
    } = await axios.get(API_URL, {
      timeout: TIMEOUT
    });
    const _0x93f581 = _0x545eb4?.result?.topScorers;
    if (!_0x93f581 || _0x93f581.length === 0) {
      throw new Error("No scorer data found.");
    }
    let _0x3ef34f = "⚽ *PREMIER LEAGUE TOP SCORERS*\n\n";
    _0x93f581.forEach(_0x50fe50 => {
      const _0xbb9138 = _0x50fe50.team.replace(/ FC| AFC/g, "");
      const _0x31ac2c = _0x50fe50.assists === "N/A" ? 0 : _0x50fe50.assists;
      const _0x2d63db = _0x50fe50.penalties === "N/A" ? 0 : _0x50fe50.penalties;
      const _0xe24392 = _0x2d63db > 0 ? " (" + _0x2d63db + " Pen)" : "";
      _0x3ef34f += "*" + _0x50fe50.rank + ".* " + _0x50fe50.player + _0xe24392 + "\n";
      _0x3ef34f += "└ 🛡️ " + _0xbb9138 + " | ⚽ " + _0x50fe50.goals + " G | 🅰️ " + _0x31ac2c + " A\n\n";
    });
    _0x3ef34f += "> _Powered by " + (_0xba9215.config?.botName || "DIFASI BOT") + "_";
    await _0xf710ad("✅");
    setTimeout(() => {
      _0xdce4a4.sendMessage(_0x2ca7d9, {
        react: {
          text: "",
          key: _0x214c08.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x283857(_0x3ef34f, {
      quoted: _0x214c08
    });
  } catch (_0x4ee9bc) {
    console.error("[EPL_SCORERS]", _0x4ee9bc.message);
    await _0xf710ad("❌");
    return _0x283857("❌ Failed to fetch top scorers.\n_" + _0x4ee9bc.message + "_");
  }
};