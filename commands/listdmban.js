const {
  getDMBanList
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x43c58d => {
  const {
    reply: _0xec5b6d,
    isOwner: _0x326925,
    isSudo: _0x214948
  } = _0x43c58d;
  if (!_0x326925 && !_0x214948) {
    return _0xec5b6d("❌ *owner and sudo!*");
  }
  const _0x122fe7 = getDMBanList().filter(_0x262c2c => _0x262c2c !== DEV);
  if (!_0x122fe7.length) {
    return _0xec5b6d("🔨 *DM BAN LIST*\n✅ No users DM banned\n");
  }
  const _0x2e469e = _0x122fe7.map((_0x2d4a66, _0x220bd5) => "" + (_0x220bd5 + 1) + ". +" + _0x2d4a66).join("\n");
  await _0xec5b6d("🔨 *DM BANS (" + _0x122fe7.length + ")*\n" + _0x2e469e + "\n");
};