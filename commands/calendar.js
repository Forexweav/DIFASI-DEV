'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x10274e) {
  if (_0x10274e === "none" || _0x10274e === "" || _0x10274e == null) {
    return "";
  } else {
    return _0x10274e;
  }
}
function renderCalendar(_0x3ca407) {
  const _0x3e6392 = new Intl.DateTimeFormat("en-CA", {
    timeZone: _0x3ca407,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const [_0x38ecf8, _0x454f65, _0x2dca44] = _0x3e6392.format(new Date()).split("-").map(Number);
  const _0xb1623e = _0x38ecf8;
  const _0x4bc457 = _0x454f65 - 1;
  const _0x106246 = _0x2dca44;
  const _0x2e6175 = new Date(Date.UTC(_0xb1623e, _0x4bc457, 1)).getUTCDay();
  const _0x132f1b = new Date(Date.UTC(_0xb1623e, _0x4bc457 + 1, 0)).getUTCDate();
  const _0x26a7f2 = new Intl.DateTimeFormat("en-GB", {
    month: "long",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(_0xb1623e, _0x4bc457, 1)));
  const _0x2d5876 = _0x1e78d7 => String(_0x1e78d7).padStart(2, " ");
  const _0x452849 = " Su Mo Tu We Th Fr Sa";
  const _0xfbc386 = [];
  let _0x3138d7 = "";
  let _0x11b07d = 0;
  for (let _0x4b99b3 = 0; _0x4b99b3 < _0x2e6175; _0x4b99b3++) {
    _0x3138d7 += "   ";
    _0x11b07d++;
  }
  for (let _0x55e7b6 = 1; _0x55e7b6 <= _0x132f1b; _0x55e7b6++) {
    const _0x7dae09 = _0x55e7b6 === _0x106246;
    _0x3138d7 += _0x7dae09 ? "»" + _0x2d5876(_0x55e7b6) : " " + _0x2d5876(_0x55e7b6);
    _0x11b07d++;
    if (_0x11b07d === 7) {
      _0xfbc386.push(_0x3138d7);
      _0x3138d7 = "";
      _0x11b07d = 0;
    }
  }
  if (_0x3138d7) {
    _0xfbc386.push(_0x3138d7);
  }
  return {
    monthName: _0x26a7f2,
    year: _0xb1623e,
    grid: [_0x452849].concat(_0xfbc386).join("\n")
  };
}
module.exports = async _0x45f006 => {
  const {
    args: _0x1f8de4,
    senderNum: _0x5be827,
    prefix: _0x238719,
    reply: _0x35f752
  } = _0x45f006;
  const _0x1914f3 = displayPrefix(_0x238719);
  const _0x415e68 = _0x1914f3 + "tzsearch";
  let _0x5a0dc3;
  if (_0x1f8de4.length) {
    const _0x2e543a = _0x1f8de4.join(" ").trim();
    _0x5a0dc3 = tzMgr.isValidTz(_0x2e543a) ? _0x2e543a : tzMgr.suggest(_0x2e543a, 1)[0] || null;
    if (!_0x5a0dc3) {
      return _0x35f752("❌ Zone not found: *" + _0x2e543a + "*\n\n" + ("• `" + _0x415e68 + " " + _0x2e543a + "` — search\n") + ("• `" + _0x1914f3 + "timezones` — full list"));
    }
  } else {
    _0x5a0dc3 = tzMgr.getTzOrDefault(_0x5be827);
  }
  const _0x209ad6 = renderCalendar(_0x5a0dc3);
  return _0x35f752("📅 *" + _0x209ad6.monthName + " " + _0x209ad6.year + "*\n\n```" + _0x209ad6.grid + "```\n" + ("»  Today: *" + tzMgr.formatDate(_0x5a0dc3) + "*\n") + ("🌍 Zone: `" + _0x5a0dc3 + "`"));
};