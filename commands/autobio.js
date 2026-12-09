const fs = require("fs");
const path = require("path");
const config = require("../config");
const defaults = require("../defaults");
const QUOTES_FILE = path.join(__dirname, "..", "data", "quotes.json");
const INTERVAL_MS = 30000;
const bioIntervals = new Map();
const loadQuotes = () => {
  try {
    if (fs.existsSync(QUOTES_FILE)) {
      return JSON.parse(fs.readFileSync(QUOTES_FILE, "utf8"));
    }
  } catch (_0x15f813) {}
  return [];
};
const getTimestamp = () => {
  let _0x44a641 = "Africa/Nairobi";
  try {
    const _0x526521 = require("../lib/timeZonesManager");
    const _0x4fbd06 = config.ownerNumber || defaults.ownerNumber || "";
    _0x44a641 = _0x526521.getTzOrDefault(_0x4fbd06);
  } catch (_0x17e559) {}
  const _0x4d5279 = new Date();
  try {
    const _0x486361 = new Intl.DateTimeFormat("en-US", {
      timeZone: _0x44a641,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      day: "2-digit",
      month: "2-digit",
      year: "2-digit"
    }).formatToParts(_0x4d5279);
    const _0x4d2df7 = _0x200c6d => (_0x486361.find(_0x51a321 => _0x51a321.type === _0x200c6d) || {}).value || "";
    const _0x32aa74 = _0x4d2df7("hour");
    const _0x174dfa = _0x4d2df7("minute").padStart(2, "0");
    const _0x31a563 = _0x4d2df7("dayPeriod").toLowerCase();
    const _0x445e34 = _0x4d2df7("day").padStart(2, "0");
    const _0x10f42b = _0x4d2df7("month").padStart(2, "0");
    const _0x15c682 = _0x4d2df7("year");
    return _0x32aa74 + ":" + _0x174dfa + _0x31a563 + " " + _0x445e34 + "/" + _0x10f42b + "/" + _0x15c682;
  } catch (_0x11fcfc) {
    const _0x4b2da1 = _0x4d5279.getHours();
    const _0xa12e37 = _0x4d5279.getMinutes().toString().padStart(2, "0");
    const _0xc853b5 = _0x4b2da1 >= 12 ? "pm" : "am";
    const _0x11d5fb = _0x4b2da1 % 12 || 12;
    const _0x2deb2f = _0x4d5279.getDate().toString().padStart(2, "0");
    const _0x9c40f1 = (_0x4d5279.getMonth() + 1).toString().padStart(2, "0");
    const _0x2afd80 = _0x4d5279.getFullYear().toString().slice(2);
    return _0x11d5fb + ":" + _0xa12e37 + _0xc853b5 + " " + _0x2deb2f + "/" + _0x9c40f1 + "/" + _0x2afd80;
  }
};
const updateBio = async _0x10e37e => {
  try {
    const _0x12ab82 = loadQuotes();
    if (!_0x12ab82.length) {
      return;
    }
    const _0x46ea54 = _0x12ab82[Math.floor(Math.random() * _0x12ab82.length)];
    const _0x1e480c = config.botName || defaults.botName || "DIFASI BOT";
    const _0x27f879 = _0x1e480c + " 🤖 " + getTimestamp() + " : \"" + _0x46ea54.quote + "\"";
    const _0x4eea56 = _0x27f879.length > 139 ? _0x27f879.slice(0, 136) + "..." : _0x27f879;
    await _0x10e37e.updateProfileStatus(_0x4eea56);
  } catch (_0x40aa51) {}
};
const startAutoBio = _0x3ba816 => {
  if (!_0x3ba816) {
    return;
  }
  if (bioIntervals.has(_0x3ba816)) {
    clearInterval(bioIntervals.get(_0x3ba816));
    bioIntervals.delete(_0x3ba816);
  }
  updateBio(_0x3ba816);
  const _0xb82719 = setInterval(() => updateBio(_0x3ba816), INTERVAL_MS);
  bioIntervals.set(_0x3ba816, _0xb82719);
};
const stopAutoBio = _0x326f44 => {
  if (!_0x326f44) {
    for (const _0xe66573 of bioIntervals.values()) {
      clearInterval(_0xe66573);
    }
    bioIntervals.clear();
    return;
  }
  if (bioIntervals.has(_0x326f44)) {
    clearInterval(bioIntervals.get(_0x326f44));
    bioIntervals.delete(_0x326f44);
  }
};
module.exports = async _0x30ce8b => {
  const {
    reply: _0x2feb6a,
    args: _0x571b7b,
    isSudo: _0x159da9,
    sock: _0xf723be,
    prefix: _0x54bf64,
    command: _0x18d17e
  } = _0x30ce8b;
  if (!_0x159da9) {
    return _0x2feb6a("❌ Owner/sudo only!");
  }
  const _0xefe731 = _0x54bf64 === "none" || _0x54bf64 === "" ? "" : _0x54bf64;
  const _0x16ed9f = "" + _0xefe731 + _0x18d17e;
  const _0x21c824 = _0x571b7b[0]?.toLowerCase();
  if (!_0x21c824 || !["on", "off"].includes(_0x21c824)) {
    const _0x295fe8 = config.autoBio ?? false;
    return _0x2feb6a("📝 *AUTO BIO*\n📍 *Current:* ✅ *ON* — Bio updating every 30s!\n_Random quotes with timestamp_\n❌ *OFF* — Bio updates stopped\n" + (_0x295fe8 ? "ON ✅" : "OFF ❌") + "\n" + ("*Usage:* " + _0x16ed9f + " on/off\n") + "_Updates bio every 30s with_\n_a random quote + timestamp_\n*Format:*\n_BotName 🤖 12:14am 19/03/26 : \"quote\"_\n");
  }
  if (_0x21c824 === "on") {
    config.autoBio = true;
    startAutoBio(_0xf723be);
    return _0x2feb6a("📝 *AUTO BIO*\n📍 *Current:* ✅ *ON* — Bio updating every 30s!\n_Random quotes with timestamp_\n❌ *OFF* — Bio updates stopped\n");
  }
  config.autoBio = false;
  stopAutoBio(_0xf723be);
  return _0x2feb6a("📝 *AUTO BIO*\n📍 *Current:* ✅ *ON* — Bio updating every 30s!\n_Random quotes with timestamp_\n❌ *OFF* — Bio updates stopped\n");
};
module.exports.startAutoBio = startAutoBio;
module.exports.stopAutoBio = stopAutoBio;