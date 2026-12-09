const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x2e9fe0 => {
  const {
    sock: _0x2dbfc3,
    reply: _0x5563c3,
    args: _0x9e65fc,
    isOwner: _0x1b5504,
    isSudo: _0x15e8cc
  } = _0x2e9fe0;
  if (!_0x1b5504 && !_0x15e8cc) {
    return _0x5563c3("❌ Command restricted to owner and sudos only !");
  }
  const _0xe65eaf = ["all", "contacts", "contacts_blacklist", "none"];
  const _0x4e7798 = (_0x9e65fc[0] || "").toLowerCase().trim();
  try {
    const _0x133b03 = await _0x2dbfc3.fetchPrivacySettings(true);
    if (!_0x4e7798 || !_0xe65eaf.includes(_0x4e7798)) {
      const _0x2bffc9 = _0x133b03?.profilePicture || _0x133b03?.profilePicturePrivacy || "unknown";
      return _0x5563c3("Profile picture privacy is currently set to: " + _0x2bffc9 + "\n\nValid options: all, contacts, contacts_blacklist, none");
    }
    await _0x2dbfc3.updateProfilePicturePrivacy(_0x4e7798);
    return _0x5563c3("Profile picture privacy updated to: " + _0x4e7798);
  } catch (_0x3ad99f) {
    return _0x5563c3("Error: " + _0x3ad99f.message);
  }
};