const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0xcba943 => {
  const {
    reply: _0x28d428,
    args: _0x457d5e,
    isSudo: _0x83ddeb,
    fromMe: _0x24a22d,
    prefix: _0x1cbe86,
    command: _0x3e2a58
  } = _0xcba943;
  if (!_0x83ddeb && !_0x24a22d) {
    return _0x28d428("❌ Only sudo/owner can use this command!");
  }
  const _0x409373 = _0x1cbe86 === "none" || _0x1cbe86 === "" ? "" : _0x1cbe86;
  const _0x10956c = "" + _0x409373 + _0x3e2a58;
  const _0x2ca44d = config.antiedit ?? defaults.antiedit ?? false;
  const _0x38080d = (_0x457d5e[0] || "").toLowerCase();
  if (!_0x38080d) {
    return _0x28d428("✏️ *ANTI-EDIT*\n\n" + ("Current: *" + (_0x2ca44d ? "ON" : "OFF") + "*\n\n") + ("• `" + _0x10956c + " on`  — enable\n") + ("• `" + _0x10956c + " off` — disable\n") + ("• `" + _0x10956c + " status` — show current"));
  }
  if (_0x38080d === "status") {
    return _0x28d428("✏️ Anti-edit is currently *" + (_0x2ca44d ? "ON" : "OFF") + "*");
  }
  let _0x1d2a6d = null;
  if (_0x38080d === "on" || _0x38080d === "enable" || _0x38080d === "true" || _0x38080d === "1") {
    _0x1d2a6d = true;
  }
  if (_0x38080d === "off" || _0x38080d === "disable" || _0x38080d === "false" || _0x38080d === "0") {
    _0x1d2a6d = false;
  }
  if (_0x1d2a6d === null) {
    return _0x28d428("❌ Invalid argument: *" + _0x38080d + "*\n\n" + ("Use `" + _0x10956c + " on`, `" + _0x10956c + " off`, or `" + _0x10956c + " status`"));
  }
  if (_0x1d2a6d === _0x2ca44d) {
    return _0x28d428("ℹ️ Anti-edit is already *" + (_0x1d2a6d ? "ON" : "OFF") + "*");
  }
  try {
    config.antiedit = _0x1d2a6d;
    return _0x28d428("✅ Anti-edit is now *" + (_0x1d2a6d ? "ON" : "OFF") + "*");
  } catch (_0x42e012) {
    return _0x28d428("❌ Failed to toggle anti-edit: " + _0x42e012.message);
  }
};