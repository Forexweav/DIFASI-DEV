'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x261a8d) {
  if (_0x261a8d === "none" || _0x261a8d === "" || _0x261a8d == null) {
    return "";
  } else {
    return _0x261a8d;
  }
}
module.exports = async _0x1193e9 => {
  const {
    args: _0x507b30,
    senderNum: _0x27d601,
    prefix: _0xeb4122,
    command: _0x3d7a6b,
    reply: _0x39d8b6,
    isSudo: _0x5bd6b3
  } = _0x1193e9;
  const _0x5cf94e = displayPrefix(_0xeb4122);
  const _0x590400 = "" + _0x5cf94e + _0x3d7a6b;
  const _0x1e8a5b = _0x5cf94e + "timezones";
  const _0x22d8b6 = _0x5cf94e + "tzsearch";
  if (!_0x5bd6b3) {
    return _0x39d8b6("❌ *Access Denied*\nOnly the *owner* or *sudo* users can change timezone settings.");
  }
  const _0x413db0 = (_0x507b30[0] || "").toLowerCase();
  if (!_0x507b30.length) {
    const _0xe7fe11 = tzMgr.getTz(_0x27d601);
    const _0x663bb0 = tzMgr.defaultTz();
    if (!_0xe7fe11) {
      return _0x39d8b6("🌍 *Timezone not set*\n\n" + ("You're currently on the bot default: `" + _0x663bb0 + "`\n\n") + "Set your own:\n" + ("• `" + _0x590400 + " Africa/Nairobi` — IANA name\n") + ("• `" + _0x590400 + " nairobi` — search by city\n") + ("• `" + _0x1e8a5b + "` — download full list\n") + ("• `" + _0x22d8b6 + " lagos` — fuzzy search"));
    }
    const _0x5018bb = tzMgr.currentOffset(_0xe7fe11);
    const _0x3055c0 = tzMgr.formatTime(_0xe7fe11);
    const _0x10e5a5 = tzMgr.formatDate(_0xe7fe11);
    return _0x39d8b6("🌍 *Your timezone*\n\n" + ("📍 Zone: `" + _0xe7fe11 + "`\n") + ("🕐 Time: *" + _0x3055c0 + "*  _(" + _0x5018bb + ")_\n") + ("📅 Date: " + _0x10e5a5 + "\n\n") + ("• Change: `" + _0x590400 + " <zone>`\n") + ("• Clear:  `" + _0x590400 + " clear`"));
  }
  if (["clear", "off", "remove", "reset"].includes(_0x413db0)) {
    const _0x2c1c18 = tzMgr.clearTz(_0x27d601);
    if (!_0x2c1c18.ok) {
      return _0x39d8b6("⚠️ Nothing to clear — you're already on default `" + tzMgr.defaultTz() + "`");
    }
    return _0x39d8b6("✅ Timezone cleared.\n\nUsing default: `" + tzMgr.defaultTz() + "`");
  }
  if (_0x413db0 === "default") {
    const _0x3f24d1 = tzMgr.defaultTz();
    tzMgr.setTz(_0x27d601, _0x3f24d1);
    return _0x39d8b6("✅ Timezone set to default: `" + _0x3f24d1 + "`\n" + ("🕐 Time: *" + tzMgr.formatTime(_0x3f24d1) + "*  _(" + tzMgr.currentOffset(_0x3f24d1) + ")_"));
  }
  const _0xa9387c = _0x507b30.join(" ").trim();
  if (tzMgr.isValidTz(_0xa9387c)) {
    tzMgr.setTz(_0x27d601, _0xa9387c);
    return _0x39d8b6("✅ *Timezone set*\n\n" + ("📍 Zone: `" + _0xa9387c + "`\n") + ("🕐 Your time: *" + tzMgr.formatTime(_0xa9387c) + "*  _(" + tzMgr.currentOffset(_0xa9387c) + ")_"));
  }
  const _0x11ff07 = tzMgr.suggest(_0xa9387c, 5);
  if (_0x11ff07.length === 1) {
    tzMgr.setTz(_0x27d601, _0x11ff07[0]);
    return _0x39d8b6("✅ *Timezone set* _(auto-corrected)_\n\n" + ("📍 Zone: `" + _0x11ff07[0] + "`\n") + ("🕐 Your time: *" + tzMgr.formatTime(_0x11ff07[0]) + "*  _(" + tzMgr.currentOffset(_0x11ff07[0]) + ")_"));
  }
  if (_0x11ff07.length > 1) {
    return _0x39d8b6("🤔 *Multiple matches for* `" + _0xa9387c + "`\n\n" + _0x11ff07.map(_0x22e6d1 => "• `" + _0x22e6d1 + "`").join("\n") + ("\n\nSet with: `" + _0x590400 + " " + _0x11ff07[0] + "`"));
  }
  return _0x39d8b6("❌ *\"" + _0xa9387c + "\"* is not a known timezone.\n\nTry:\n" + ("• `" + _0x22d8b6 + " " + _0xa9387c + "` — search by city\n") + ("• `" + _0x1e8a5b + "` — download full list\n") + ("• `" + _0x590400 + " Africa/Nairobi` — exact IANA name\n\n") + "_Find your zone: https://en.wikipedia.org/wiki/List_of_tz_database_time_zones_");
};