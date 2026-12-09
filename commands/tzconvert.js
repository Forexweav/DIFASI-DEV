'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x3de797) {
  if (_0x3de797 === "none" || _0x3de797 === "" || _0x3de797 == null) {
    return "";
  } else {
    return _0x3de797;
  }
}
module.exports = async _0x149678 => {
  const {
    args: _0x513d28,
    senderNum: _0x455b18,
    prefix: _0x2a6cb2,
    command: _0x47b7a8,
    reply: _0x8220dc
  } = _0x149678;
  const _0x75e4a9 = displayPrefix(_0x2a6cb2);
  const _0x1260e8 = "" + _0x75e4a9 + _0x47b7a8;
  const _0x5efaf3 = _0x75e4a9 + "tzsearch";
  const _0x52a3af = _0x75e4a9 + "timezones";
  if (_0x513d28.length < 2) {
    return _0x8220dc("🕐 *Time Zone Converter*\n\n" + ("• `" + _0x1260e8 + " <HH:MM> <toZone>` — from your time\n") + ("• `" + _0x1260e8 + " <HH:MM> <fromZone> <toZone>` — explicit\n\n") + "Examples:\n" + ("`" + _0x1260e8 + " 14:30 Asia/Kolkata`\n") + ("`" + _0x1260e8 + " 09:00 Africa/Nairobi Europe/London`"));
  }
  const _0x4f8402 = _0x513d28[0];
  let _0x4e94d8;
  let _0x52a287;
  let _0x4e1cac;
  const _0x558ca7 = _0x200f1a => tzMgr.isValidTz(_0x200f1a) ? _0x200f1a : tzMgr.suggest(_0x200f1a, 1)[0] || null;
  if (_0x513d28.length === 2) {
    _0x4e94d8 = tzMgr.getTzOrDefault(_0x455b18);
    _0x4e1cac = "your tz (" + _0x4e94d8 + ")";
    _0x52a287 = _0x558ca7(_0x513d28[1]);
    if (!_0x52a287) {
      return _0x8220dc("❌ To zone not found: *" + _0x513d28[1] + "*\n\n" + ("• `" + _0x5efaf3 + " " + _0x513d28[1] + "` — search\n") + ("• `" + _0x52a3af + "` — full list"));
    }
  } else {
    _0x4e94d8 = _0x558ca7(_0x513d28[1]);
    _0x52a287 = _0x558ca7(_0x513d28.slice(2).join(" "));
    if (!_0x4e94d8) {
      return _0x8220dc("❌ From zone not found: *" + _0x513d28[1] + "*");
    }
    if (!_0x52a287) {
      return _0x8220dc("❌ To zone not found: *" + _0x513d28.slice(2).join(" ") + "*");
    }
    _0x4e1cac = _0x4e94d8;
  }
  const _0x565ace = tzMgr.convertWallTime(_0x4f8402, _0x52a287, _0x4e94d8);
  if (!_0x565ace) {
    return _0x8220dc("❌ Invalid time: `" + _0x4f8402 + "`\nUse 24-hour `HH:MM` (e.g. `14:30`, `09:05`)");
  }
  const _0x208ae7 = String(_0x565ace.input.hh).padStart(2, "0");
  const _0x46efdb = String(_0x565ace.input.mm).padStart(2, "0");
  return _0x8220dc("🕐 *Time Conversion*\n\n" + ("📤 From: *" + _0x208ae7 + ":" + _0x46efdb + "*  _" + _0x4e1cac + "_\n") + ("📥 To:   *" + _0x565ace.output.time + "*  _" + _0x565ace.output.tz + "_\n") + ("📅 Date: " + _0x565ace.output.date + "\n") + ("📍 Offset: " + _0x565ace.output.offset));
};