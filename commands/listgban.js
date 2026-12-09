const {
  getGBanList
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x12e9ec => {
  const {
    reply: _0x1f61f4,
    isOwner: _0x4b0569,
    isSudo: _0x35a4a4
  } = _0x12e9ec;
  if (!_0x4b0569 && !_0x35a4a4) {
    return _0x1f61f4("❌ *owner and sudo!*");
  }
  const _0x26f943 = getGBanList().filter(_0x2d8dd8 => _0x2d8dd8 !== DEV);
  if (!_0x26f943.length) {
    return _0x1f61f4("🔨 *GROUP BAN LIST*\n✅ No users group banned\n");
  }
  const _0xb44694 = _0x26f943.map((_0x38d4a3, _0x5591ec) => "" + (_0x5591ec + 1) + ". +" + _0x38d4a3).join("\n");
  await _0x1f61f4("🔨 *GROUP BANS (" + _0x26f943.length + ")*\n" + _0xb44694 + "\n");
};