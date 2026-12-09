const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  remDMBan
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x516253 => {
  const {
    reply: _0x1595f9,
    args: _0x5827b1,
    quoted: _0x48dfdd,
    msg: _0xfdd7ae,
    sock: _0x47e2d7,
    jid: _0x492117,
    isOwner: _0xaf2182,
    isSudo: _0x1e693e
  } = _0x516253;
  if (!_0xaf2182 && !_0x1e693e) {
    return _0x1595f9("❌ *owner and sudo!*");
  }
  const _0x354bb0 = await resolveTarget(_0x5827b1, _0x48dfdd, _0xfdd7ae, _0x47e2d7, _0x492117);
  if (_0x354bb0.wasLid) {
    return _0x1595f9("❌ *Cannot resolve linked device.*\n_Type number directly: .remdmban 256XXXXXXXXX_");
  }
  if (!_0x354bb0.num) {
    return _0x1595f9("❌ *No target!* Tag, reply, or provide a number.");
  }
  const _0x2b7bd8 = _0x354bb0.num;
  if (_0x2b7bd8 === DEV) {
    return _0x1595f9("✅ *DM BAN LIFTED*\n👤 *+" + _0x2b7bd8 + "*\n✅ Unblocked from DMs");
  }
  const _0xaf3d76 = remDMBan(_0x2b7bd8);
  if (!_0xaf3d76) {
    return _0x1595f9("⚠️ *+" + _0x2b7bd8 + " is not in DM ban list!*");
  }
  await _0x1595f9("✅ *DM BAN LIFTED*\n👤 *+" + _0x2b7bd8 + "*\n✅ Unblocked from DMs");
};