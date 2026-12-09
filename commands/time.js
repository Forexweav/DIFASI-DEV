'use strict';

const tzMgr = require("../lib/timeZonesManager");
function displayPrefix(_0x41d63b) {
  if (_0x41d63b === "none" || _0x41d63b === "" || _0x41d63b == null) {
    return "";
  } else {
    return _0x41d63b;
  }
}
module.exports = async _0x399495 => {
  const {
    args: _0x1f88fa,
    senderNum: _0x1df23c,
    prefix: _0x1661fd,
    reply: _0x5206f5
  } = _0x399495;
  const _0x5bff2e = displayPrefix(_0x1661fd);
  const _0x365311 = _0x5bff2e + "timezones";
  const _0x1cc32c = _0x5bff2e + "tzsearch";
  if (_0x1f88fa.length) {
    const _0xf5a91f = _0x1f88fa.join(" ").trim();
    const _0x17083d = tzMgr.isValidTz(_0xf5a91f) ? _0xf5a91f : tzMgr.suggest(_0xf5a91f, 1)[0] || null;
    if (!_0x17083d) {
      return _0x5206f5("❌ Zone not found: *" + _0xf5a91f + "*\n\n" + ("• `" + _0x1cc32c + " " + _0xf5a91f + "` — search\n") + ("• `" + _0x365311 + "` — full list"));
    }
    return _0x5206f5("🕐 *" + _0x17083d + "*\n\n" + ("Time: *" + tzMgr.formatTime(_0x17083d) + "*\n") + ("Date: " + tzMgr.formatDate(_0x17083d) + "\n") + ("Offset: " + tzMgr.currentOffset(_0x17083d)));
  }
  const _0x1dfbbf = tzMgr.getTzOrDefault(_0x1df23c);
  return _0x5206f5("🕐 *Your time*\n\n" + ("*" + tzMgr.formatTime(_0x1dfbbf) + "*\n") + ("_" + _0x1dfbbf + "  (" + tzMgr.currentOffset(_0x1dfbbf) + ")_"));
};