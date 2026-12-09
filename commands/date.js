'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x1de30d) {
  if (_0x1de30d === "none" || _0x1de30d === "" || _0x1de30d == null) {
    return "";
  } else {
    return _0x1de30d;
  }
}
module.exports = async _0x36ab71 => {
  const {
    args: _0x4c49ba,
    senderNum: _0x2b0fec,
    prefix: _0x183251,
    reply: _0x219f25
  } = _0x36ab71;
  const _0x77c5a8 = displayPrefix(_0x183251);
  const _0x295d00 = _0x77c5a8 + "tzsearch";
  const _0x557eae = _0x77c5a8 + "timezones";
  if (_0x4c49ba.length) {
    const _0x4779ab = _0x4c49ba.join(" ").trim();
    const _0x35f14f = tzMgr.isValidTz(_0x4779ab) ? _0x4779ab : tzMgr.suggest(_0x4779ab, 1)[0] || null;
    if (!_0x35f14f) {
      return _0x219f25("❌ Zone not found: *" + _0x4779ab + "*\n\n" + ("• `" + _0x295d00 + " " + _0x4779ab + "` — search\n") + ("• `" + _0x557eae + "` — full list"));
    }
    return _0x219f25("📅 *" + _0x35f14f + "*\n\n" + tzMgr.formatDate(_0x35f14f));
  }
  const _0x47e9ba = tzMgr.getTzOrDefault(_0x2b0fec);
  return _0x219f25("📅 *Today*\n\n" + tzMgr.formatDate(_0x47e9ba) + "\n\n_" + _0x47e9ba + "_");
};