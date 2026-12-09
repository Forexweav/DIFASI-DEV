const {
  setBlacklistAction,
  getStatus,
  VALID_ACTIONS
} = require("../lib/anticallhelper");
module.exports = async _0x13510c => {
  const {
    reply: _0x108269,
    args: _0xd1bb43,
    isSudo: _0x400e6b
  } = _0x13510c;
  if (!_0x400e6b) {
    return _0x108269("❌ *ACCESS DENIED*");
  }
  const _0x22a155 = (_0xd1bb43[0] || "").toLowerCase();
  if (!_0x22a155) {
    const _0x2b84bd = getStatus();
    return _0x108269("⚫ *BLACKLIST ACTION*\n" + ("Current: *" + _0x2b84bd.blacklistAction + "*\n\n") + "Choose one:\n*.anticall blacklistmode msg* — reject + message\n*.anticall blacklistmode decline* — silent reject\n*.anticall blacklistmode block* — reject + block");
  }
  if (!VALID_ACTIONS.includes(_0x22a155)) {
    return _0x108269("❌ Invalid. Choose from: " + VALID_ACTIONS.join(", "));
  }
  const _0xcc2e1f = setBlacklistAction(_0x22a155);
  if (!_0xcc2e1f) {
    return _0x108269("❌ Failed to save.");
  }
  return _0x108269("✅ Blacklist action → *" + _0x22a155.toUpperCase() + "*");
};