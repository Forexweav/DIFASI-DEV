const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  remGBan
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x3db604 => {
  const {
    reply: _0x1ef6cc,
    args: _0x19387e,
    quoted: _0x209f3e,
    msg: _0x5f2e54,
    sock: _0x57e02b,
    jid: _0x24979a,
    isOwner: _0x560e2b,
    isSudo: _0x4ef98c
  } = _0x3db604;
  if (!_0x560e2b && !_0x4ef98c) {
    return _0x1ef6cc("❌ *owner and sudo!*");
  }
  const _0x3b6f49 = await resolveTarget(_0x19387e, _0x209f3e, _0x5f2e54, _0x57e02b, _0x24979a);
  if (_0x3b6f49.wasLid) {
    return _0x1ef6cc("❌ *Cannot resolve linked device.*\n_Type number directly: .remgban 256XXXXXXXXX_");
  }
  if (!_0x3b6f49.num) {
    return _0x1ef6cc("❌ *No target!* Tag, reply, or provide a number.");
  }
  const _0x2318e1 = _0x3b6f49.num;
  if (_0x2318e1 === DEV) {
    return _0x1ef6cc("✅ *GROUP BAN LIFTED*\n👤 *+" + _0x2318e1 + "*\n✅ Unblocked from groups");
  }
  const _0x340495 = remGBan(_0x2318e1);
  if (!_0x340495) {
    return _0x1ef6cc("⚠️ *+" + _0x2318e1 + " is not in group ban list!");
  }
  await _0x1ef6cc("✅ *GROUP BAN LIFTED*\n👤 *+" + _0x2318e1 + "*\n✅ Unblocked from groups");
};