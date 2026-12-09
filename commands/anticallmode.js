const {
  setMode,
  getStatus,
  VALID_MODES
} = require("../lib/anticallhelper");
module.exports = async _0x22613d => {
  const {
    reply: _0x5e061c,
    args: _0x486b70,
    isSudo: _0x2f8096
  } = _0x22613d;
  if (!_0x2f8096) {
    return _0x5e061c("❌ *ACCESS DENIED*");
  }
  const _0x4c9da9 = (_0x486b70[0] || "").toLowerCase();
  if (!_0x4c9da9) {
    return _0x5e061c("📵 *ANTI-CALL MODE*\n\n*Toggle:* on | off\n*Filter:* all | whitelist | blacklist\n*Action:* msg | decline | block");
  }
  if (!VALID_MODES.includes(_0x4c9da9)) {
    return _0x5e061c("❌ Invalid mode *" + _0x4c9da9 + "*.\nValid: " + VALID_MODES.join(", "));
  }
  const _0x2496a6 = setMode(_0x4c9da9);
  if (!_0x2496a6) {
    return _0x5e061c("❌ Failed to save mode.");
  }
  const _0x135d6b = getStatus();
  const _0x5f1a0c = _0x4c9da9 === "whitelist" ? "\n\nWhitelist: *" + _0x135d6b.whitelistCount + "* number(s).\n_Add with_ *.anticall whitelist add 256...*" : _0x4c9da9 === "blacklist" ? "\n\nBlacklist: *" + _0x135d6b.blacklistCount + "* number(s)." + ("\n_Action for these:_ *" + _0x135d6b.blacklistAction + "*") + "\n_Add with_ *.anticall blacklist add 256...*" : "";
  return _0x5e061c("✅ Anti-call mode → *" + _0x135d6b.mode.toUpperCase() + "*" + _0x5f1a0c);
};