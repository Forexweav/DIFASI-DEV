'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x5c7fbd) {
  if (_0x5c7fbd === "none" || _0x5c7fbd === "" || _0x5c7fbd == null) {
    return "";
  } else {
    return _0x5c7fbd;
  }
}
module.exports = async _0x7bbfb6 => {
  const {
    args: _0x21a834,
    prefix: _0x4b67a4,
    command: _0x109143,
    reply: _0x282299
  } = _0x7bbfb6;
  const _0x360a67 = displayPrefix(_0x4b67a4);
  const _0x3d79a1 = "" + _0x360a67 + _0x109143;
  const _0x4bf156 = _0x360a67 + "timezones";
  const _0x348a75 = _0x360a67 + "settimezone";
  const _0x25eb9c = _0x21a834.join(" ").trim();
  if (!_0x25eb9c) {
    return _0x282299("🔎 *Timezone Search*\n\n" + ("Usage: `" + _0x3d79a1 + " <city or region>`\n\n") + "Examples:\n" + ("• `" + _0x3d79a1 + " nairobi`\n") + ("• `" + _0x3d79a1 + " kolkata`\n") + ("• `" + _0x3d79a1 + " new york`\n\n") + ("Full list: `" + _0x4bf156 + "`"));
  }
  const _0x3d8b3a = tzMgr.search(_0x25eb9c, 20);
  if (!_0x3d8b3a.length) {
    const _0x4423d4 = tzMgr.suggest(_0x25eb9c, 5);
    if (!_0x4423d4.length) {
      return _0x282299("❌ No matches for *" + _0x25eb9c + "*\n\n• Try a different spelling\n" + ("• Download the full list: `" + _0x4bf156 + "`"));
    }
    return _0x282299("❌ No exact matches for *" + _0x25eb9c + "*\n\n🤔 Did you mean:\n" + _0x4423d4.map(_0x5008bc => "• `" + _0x5008bc + "`").join("\n"));
  }
  const _0x3ed113 = _0x3d8b3a.map(_0x140489 => "• `" + _0x140489 + "`").join("\n");
  return _0x282299("🔎 *Matches for \"" + _0x25eb9c + "\"* (" + _0x3d8b3a.length + ")\n\n" + _0x3ed113 + "\n\n" + ("Set with: `" + _0x348a75 + " " + _0x3d8b3a[0] + "`"));
};