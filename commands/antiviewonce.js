'use strict';

const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x48d9e8 => {
  const {
    reply: _0x49b68e,
    isSudo: _0x11544e,
    args: _0x31d815
  } = _0x48d9e8;
  if (!_0x11544e) {
    return _0x49b68e("❌ Only owner/sudo can use this command!");
  }
  const _0x1f2d52 = _0x31d815[0]?.toLowerCase();
  let _0x306ca1 = config.antiViewOnce;
  if (_0x306ca1 === "chat" || _0x306ca1 === "private") {
    _0x306ca1 = "on";
  }
  if (_0x306ca1 !== "on" && _0x306ca1 !== "off") {
    _0x306ca1 = "off";
  }
  if (!_0x1f2d52) {
    return _0x49b68e("👁️ *Anti-ViewOnce* is *" + _0x306ca1.toUpperCase() + "*\n\nUsage:\n• `.antiviewonce on` — Save and forward VOs to your DM.\n• `.antiviewonce off` — Disable auto-forwarding (still saves for .vv)");
  }
  if (!["on", "off"].includes(_0x1f2d52)) {
    return _0x49b68e("❌ Use: `.antiviewonce on` or `.antiviewonce off`");
  }
  if (_0x306ca1 === _0x1f2d52) {
    return _0x49b68e("✅ Anti-ViewOnce is already *" + _0x1f2d52.toUpperCase() + "*");
  }
  if (typeof config.set === "function") {
    config.set("antiViewOnce", _0x1f2d52);
  } else {
    config.antiViewOnce = _0x1f2d52;
  }
  return _0x49b68e("✅ Anti-ViewOnce turned *" + _0x1f2d52.toUpperCase() + "*\n_View-once messages will now be instantly sent to your DM._");
};