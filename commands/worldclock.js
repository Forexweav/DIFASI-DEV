'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x40d66f) {
  if (_0x40d66f === "none" || _0x40d66f === "" || _0x40d66f == null) {
    return "";
  } else {
    return _0x40d66f;
  }
}
const PRESET_ZONES = ["Africa/Nairobi", "Africa/Lagos", "Europe/London", "Europe/Paris", "America/New_York", "America/Los_Angeles", "Asia/Dubai", "Asia/Kolkata", "Asia/Singapore", "Asia/Tokyo", "Australia/Sydney"];
function renderRow(_0x307c78) {
  const _0x412fd = tzMgr.getEntry(_0x307c78);
  const _0x1f259e = _0x412fd && _0x412fd.city ? _0x412fd.city : _0x307c78;
  const _0x1c1a9d = _0x1f259e.length > 16 ? _0x1f259e.slice(0, 15) + "…" : _0x1f259e;
  const _0x3fc678 = tzMgr.formatTime(_0x307c78) || "--:--:--";
  const _0x1ad349 = tzMgr.currentOffset(_0x307c78) || "";
  return " " + _0x1c1a9d.padEnd(17, " ") + " " + _0x3fc678 + "  " + _0x1ad349;
}
module.exports = async _0x2097b8 => {
  const {
    args: _0x5c625a,
    senderNum: _0x40d62e,
    prefix: _0x2361ad,
    command: _0x1e0c63,
    reply: _0x1f4567
  } = _0x2097b8;
  const _0x5dd9ee = displayPrefix(_0x2361ad);
  const _0x1176e0 = _0x5dd9ee + "tzsearch";
  const _0x38812b = tzMgr.getTzOrDefault(_0x40d62e);
  let _0xb6b914 = [];
  if (_0x5c625a.length) {
    for (const _0x574872 of _0x5c625a) {
      if (!_0x574872) {
        continue;
      }
      const _0x3fba1f = tzMgr.isValidTz(_0x574872) ? _0x574872 : tzMgr.suggest(_0x574872, 1)[0] || null;
      if (!_0x3fba1f) {
        return _0x1f4567("❌ Zone not found: *" + _0x574872 + "*\n\n" + ("• `" + _0x1176e0 + " " + _0x574872 + "` — search\n") + ("• `" + _0x5dd9ee + "timezones` — full list"));
      }
      _0xb6b914.push(_0x3fba1f);
    }
  } else {
    _0xb6b914 = PRESET_ZONES.slice();
  }
  const _0x332f09 = {};
  const _0x1ac0aa = [];
  const _0x46073b = _0x5f31c8 => {
    if (!_0x332f09[_0x5f31c8]) {
      _0x332f09[_0x5f31c8] = true;
      _0x1ac0aa.push(_0x5f31c8);
    }
  };
  _0x46073b(_0x38812b);
  for (const _0x507be5 of _0xb6b914) {
    _0x46073b(_0x507be5);
  }
  const _0x75a763 = _0x1ac0aa.map(renderRow).join("\n");
  return _0x1f4567("🌍 *World Clock*\n\n```" + _0x75a763 + "```\n" + ("📍 _Your zone: `" + _0x38812b + "`_\n") + ("_Customize: `" + _0x5dd9ee + _0x1e0c63 + " Asia/Tokyo Europe/London`_"));
};