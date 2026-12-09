module.exports = async _0x2fe63f => {
  const {
    sock: _0xec24d9,
    reply: _0x23a9ad,
    isOwner: _0x20c2d0,
    isSudo: _0x2b6638
  } = _0x2fe63f;
  if (!_0x20c2d0 && !_0x2b6638) {
    return _0x23a9ad("❌ Command restricted to owner and sudos only !");
  }
  try {
    const _0x3c3ca2 = await _0xec24d9.fetchPrivacySettings(true);
    const _0x3d9edb = _0x3c3ca2?.lastSeenPrivacy || _0x3c3ca2?.lastSeen || "unknown";
    const _0xd6b7e6 = _0x3c3ca2?.profilePicturePrivacy || _0x3c3ca2?.profilePicture || "unknown";
    const _0x47835a = _0x3c3ca2?.onlinePrivacy || _0x3c3ca2?.online || "unknown";
    const _0x5ebc21 = _0x3c3ca2?.groupAddPrivacy || _0x3c3ca2?.groupAdd || "unknown";
    const _0x3754bd = "*Privacy Settings*\n\n" + ("Last Seen: " + _0x3d9edb + "\n") + ("Profile Picture: " + _0xd6b7e6 + "\n") + ("Online: " + _0x47835a + "\n") + ("Group Add: " + _0x5ebc21);
    return _0x23a9ad(_0x3754bd);
  } catch (_0x25b435) {
    return _0x23a9ad("❌ Failed to fetch privacy settings: " + _0x25b435.message);
  }
};