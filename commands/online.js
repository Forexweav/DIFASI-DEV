const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x454384 => {
  const {
    sock: _0x5d2027,
    reply: _0x56d98e,
    args: _0x4fa648,
    isOwner: _0x2a7a20,
    isSudo: _0x2b137a
  } = _0x454384;
  if (!_0x2a7a20 && !_0x2b137a) {
    return _0x56d98e("❌ Command restricted to owner and sudos only !");
  }
  const _0xdb7355 = ["all", "match_last_seen"];
  const _0x24b276 = (_0x4fa648[0] || "").toLowerCase().trim();
  try {
    const _0x5bbd5d = await _0x5d2027.fetchPrivacySettings(true);
    if (!_0x24b276 || !_0xdb7355.includes(_0x24b276)) {
      const _0xc55380 = _0x5bbd5d?.online || _0x5bbd5d?.onlinePrivacy || "unknown";
      return _0x56d98e("Online privacy is currently set to: " + _0xc55380 + "\n\nValid options: all, match_last_seen");
    }
    await _0x5d2027.updateOnlinePrivacy(_0x24b276);
    return _0x56d98e("Online privacy updated to: " + _0x24b276);
  } catch (_0x19201a) {
    return _0x56d98e("Error: " + _0x19201a.message);
  }
};