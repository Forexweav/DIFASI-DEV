const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0xd04494 => {
  const {
    sock: _0x255dbc,
    reply: _0x5cc994,
    args: _0x117bc4,
    isOwner: _0x16eb1e,
    isSudo: _0xe39106
  } = _0xd04494;
  if (!_0x16eb1e && !_0xe39106) {
    return _0x5cc994("❌ Command restricted to owner and sudos only !");
  }
  const _0x516984 = ["all", "contacts", "contacts_blacklist", "none"];
  const _0x2dc8cc = (_0x117bc4[0] || "").toLowerCase().trim();
  try {
    const _0x2d89fb = await _0x255dbc.fetchPrivacySettings(true);
    if (!_0x2dc8cc || !_0x516984.includes(_0x2dc8cc)) {
      const _0x23d31d = _0x2d89fb?.groupAdd || _0x2d89fb?.groupAddPrivacy || "unknown";
      return _0x5cc994("Group add privacy is currently set to: " + _0x23d31d + "\n\nValid options: all, contacts, contacts_blacklist, none");
    }
    await _0x255dbc.updateGroupsAddPrivacy(_0x2dc8cc);
    return _0x5cc994("Group add privacy updated to: " + _0x2dc8cc);
  } catch (_0x5e6f48) {
    return _0x5cc994("Error: " + _0x5e6f48.message);
  }
};