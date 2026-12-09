const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x52d2f0 => {
  const {
    sock: _0x32afcf,
    reply: _0x49c24d,
    args: _0x395f70,
    isOwner: _0x2c8c59,
    isSudo: _0x329495
  } = _0x52d2f0;
  if (!_0x2c8c59 && !_0x329495) {
    return _0x49c24d("❌ Command restricted to owner and sudos only !");
  }
  const _0xab7ab7 = ["all", "contacts", "contacts_blacklist", "none"];
  const _0x4cc52d = (_0x395f70[0] || "").toLowerCase().trim();
  try {
    const _0xd89a56 = await _0x32afcf.fetchPrivacySettings(true);
    if (!_0x4cc52d || !_0xab7ab7.includes(_0x4cc52d)) {
      const _0x515d1f = _0xd89a56?.lastSeen || _0xd89a56?.lastSeenPrivacy || "unknown";
      return _0x49c24d("Last seen privacy is currently set to: " + _0x515d1f + "\n\nValid options: all, contacts, contacts_blacklist, none");
    }
    await _0x32afcf.updateLastSeenPrivacy(_0x4cc52d);
    return _0x49c24d("Last seen privacy updated to: " + _0x4cc52d);
  } catch (_0x142b52) {
    return _0x49c24d("Error: " + _0x142b52.message);
  }
};