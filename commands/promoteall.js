const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x99f10f => {
  const {
    sock: _0x5a8bf4,
    jid: _0x25a472,
    fromGroup: _0x36fb21,
    isSudo: _0x59723b,
    reply: _0x53ab65
  } = _0x99f10f;
  if (!_0x36fb21) {
    return _0x53ab65("❌ This command can only be used in groups!");
  }
  if (!_0x59723b) {
    return _0x53ab65("❌ Only sudo/owner can use this command!");
  }
  const _0x1dbd79 = await isBotAdmin(_0x5a8bf4, _0x25a472);
  if (!_0x1dbd79) {
    return _0x53ab65("❌ I need to be an admin first!");
  }
  try {
    const _0x5597fc = await _0x5a8bf4.groupMetadata(_0x25a472);
    const _0x2eb0f4 = _0x5597fc.participants;
    let _0x1d96b2 = [];
    for (let _0x1e2413 of _0x2eb0f4) {
      const _0x1d3f29 = _0x1e2413.admin === "admin" || _0x1e2413.admin === "superadmin";
      if (!_0x1d3f29) {
        _0x1d96b2.push(_0x1e2413.id);
      }
    }
    if (_0x1d96b2.length === 0) {
      return _0x53ab65("✅ Everyone is already an admin.");
    }
    await _0x5a8bf4.groupParticipantsUpdate(_0x25a472, _0x1d96b2, "promote");
    await _0x53ab65("✅ Successfully promoted *" + _0x1d96b2.length + "* members.");
  } catch (_0x2712de) {
    await _0x53ab65("❌ Failed to promote all: " + _0x2712de.message);
  }
};