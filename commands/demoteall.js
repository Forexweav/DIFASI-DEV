const {
  isBotAdmin
} = require("../lib/utils");
const cleanId = _0x37b6ac => {
  if (!_0x37b6ac) {
    return "";
  }
  return String(_0x37b6ac).replace(/@.*$/, "").replace(/:\d+$/, "");
};
module.exports = async _0x114fd4 => {
  const {
    sock: _0x340c8d,
    jid: _0x599234,
    fromGroup: _0x2eff9b,
    isSudo: _0x29bff6,
    reply: _0x4aeb47,
    sender: _0x55f490
  } = _0x114fd4;
  if (!_0x2eff9b) {
    return _0x4aeb47("❌ This command can only be used in groups!");
  }
  if (!_0x29bff6) {
    return _0x4aeb47("❌ Only sudo/owner can use this command!");
  }
  const _0x4eaf27 = await isBotAdmin(_0x340c8d, _0x599234);
  if (!_0x4eaf27) {
    return _0x4aeb47("❌ I need to be an admin first!");
  }
  try {
    const _0x439f9b = await _0x340c8d.groupMetadata(_0x599234);
    const _0x188284 = _0x439f9b.participants || [];
    const _0x46016b = cleanId(_0x340c8d.user?.id);
    const _0x2262e6 = cleanId(_0x340c8d.user?.lid);
    const _0x4f4541 = cleanId(_0x55f490);
    let _0x52cc5d = [];
    for (let _0x5db1bf of _0x188284) {
      const _0x5c6296 = _0x5db1bf.admin === "admin" || _0x5db1bf.admin === "superadmin";
      if (!_0x5c6296) {
        continue;
      }
      const _0x294479 = cleanId(_0x5db1bf.id);
      const _0x56baed = cleanId(_0x5db1bf.lid);
      const _0x362c00 = _0x46016b && (_0x294479 === _0x46016b || _0x56baed === _0x46016b) || _0x2262e6 && (_0x294479 === _0x2262e6 || _0x56baed === _0x2262e6);
      const _0x5db1da = _0x4f4541 && (_0x294479 === _0x4f4541 || _0x56baed === _0x4f4541);
      if (!_0x362c00 && !_0x5db1da) {
        _0x52cc5d.push(_0x5db1bf.id);
      }
    }
    if (_0x52cc5d.length === 0) {
      return _0x4aeb47("✅ No other admins to demote.");
    }
    await _0x340c8d.groupParticipantsUpdate(_0x599234, _0x52cc5d, "demote");
    await _0x4aeb47("✅ Successfully demoted *" + _0x52cc5d.length + "* admins.");
  } catch (_0x285d1b) {
    await _0x4aeb47("❌ Failed to demote all: " + _0x285d1b.message);
  }
};