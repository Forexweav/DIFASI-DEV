'use strict';

const axios = require("axios");
const API_URL = "https://api.princetechn.com/api/football/news?apikey=prince";
const TIMEOUT = 15000;
module.exports = async _0x9e2b09 => {
  const {
    sock: _0x3c0c40,
    msg: _0x214e6d,
    jid: _0xc9ec7c,
    reply: _0x27a234,
    react: _0x4a3e0f,
    prefix: _0x504e7d,
    command: _0x2b7a01
  } = _0x9e2b09;
  const _0x23c288 = _0x504e7d === "none" || _0x504e7d === "" || _0x504e7d == null ? "" : _0x504e7d;
  const _0x59e505 = "" + _0x23c288 + _0x2b7a01;
  await _0x4a3e0f("⏳");
  try {
    const {
      data: _0x45927c
    } = await axios.get(API_URL, {
      timeout: TIMEOUT
    });
    const _0x47a8c0 = _0x45927c?.result?.data?.items;
    if (!_0x47a8c0 || _0x47a8c0.length === 0) {
      throw new Error("No news articles returned from the API.");
    }
    const _0x718be2 = _0x47a8c0.slice(0, 5);
    let _0x44fdea = "⚽ *LATEST FOOTBALL NEWS*\n\n";
    _0x718be2.forEach((_0x179e67, _0x1fa773) => {
      let _0x2f6320 = _0x179e67.summary || "No summary available.";
      if (_0x2f6320.length > 120) {
        _0x2f6320 = _0x2f6320.substring(0, 117) + "...";
      }
      const _0x4c4e0b = new Date(parseInt(_0x179e67.createdAt)).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      });
      const _0x2d57e1 = _0x179e67.stat?.viewCount || 0;
      _0x44fdea += "*" + (_0x1fa773 + 1) + ". " + _0x179e67.title + "*\n";
      _0x44fdea += "📝 _" + _0x2f6320 + "_\n";
      _0x44fdea += "👁️ " + _0x2d57e1 + " views  |  📅 " + _0x4c4e0b + "\n\n";
    });
    _0x44fdea += "> _Powered by " + (_0x9e2b09.config?.botName || "DIFASI BOT") + "_";
    await _0x4a3e0f("✅");
    setTimeout(() => {
      _0x3c0c40.sendMessage(_0xc9ec7c, {
        react: {
          text: "",
          key: _0x214e6d.key
        }
      }).catch(() => {});
    }, 3000);
    return _0x27a234(_0x44fdea, {
      quoted: _0x214e6d
    });
  } catch (_0x2c7bf0) {
    console.error("[FOOTBALL_NEWS]", _0x2c7bf0.message);
    await _0x4a3e0f("❌");
    return _0x27a234("❌ Failed to fetch football news.\n\n" + ("_" + _0x2c7bf0.message + "_"));
  }
};