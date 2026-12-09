'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x32b92b) {
  if (_0x32b92b === "none" || _0x32b92b === "" || _0x32b92b == null) {
    return "";
  } else {
    return _0x32b92b;
  }
}
module.exports = async _0x19a834 => {
  const {
    args: _0x22fbfb,
    senderNum: _0x121ac5,
    prefix: _0x1c7f90,
    reply: _0x4648b6
  } = _0x19a834;
  const _0x56e452 = displayPrefix(_0x1c7f90);
  const _0xd5ee7d = _0x56e452 + "tzsearch";
  const _0x20991d = _0x56e452 + "timezones";
  let _0x41b042;
  if (_0x22fbfb.length) {
    const _0x2990de = _0x22fbfb.join(" ").trim();
    _0x41b042 = tzMgr.isValidTz(_0x2990de) ? _0x2990de : tzMgr.suggest(_0x2990de, 1)[0] || null;
    if (!_0x41b042) {
      return _0x4648b6("❌ Zone not found: *" + _0x2990de + "*\n\n" + ("• `" + _0xd5ee7d + " " + _0x2990de + "` — search\n") + ("• `" + _0x20991d + "` — full list"));
    }
  } else {
    _0x41b042 = tzMgr.getTzOrDefault(_0x121ac5);
  }
  const _0x39c719 = new Date();
  const _0x318861 = tzMgr.currentOffset(_0x41b042, _0x39c719);
  const _0xdd881d = new Date(_0x39c719.getTime() + 15552000000);
  const _0x3e77c9 = tzMgr.currentOffset(_0x41b042, _0xdd881d);
  const _0x3307b9 = _0x318861 !== _0x3e77c9;
  return _0x4648b6("📍 *Offset Info*\n\n" + ("🌍 Zone: `" + _0x41b042 + "`\n") + ("🕐 Now: *" + tzMgr.formatTime(_0x41b042, _0x39c719) + "*\n") + ("📅 Today: " + tzMgr.formatDate(_0x41b042, _0x39c719) + "\n") + ("📍 Current offset: *" + _0x318861 + "*\n") + (_0x3307b9 ? "🔁 DST observed — 6 mo from now: " + _0x3e77c9 + "\n" : "☀️ No DST observed for this zone\n") + "\n_Offsets computed live by Node's ICU — never stale._");
};