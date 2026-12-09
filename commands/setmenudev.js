'use strict';

const config = require("../config");
const defaults = require("../defaults");
const MAX_LEN = 40;
module.exports = async _0x3e0ee8 => {
  const {
    reply: _0x6eff2f,
    args: _0x2ed02e,
    isSudo: _0x49c1f5,
    prefix: _0x254f85,
    command: _0x49c486
  } = _0x3e0ee8;
  if (!_0x49c1f5) {
    return _0x6eff2f("❌ Only *owner* or *sudo* can change the developer name.");
  }
  const _0x3a6337 = _0x254f85 === "none" || _0x254f85 === "" ? "" : _0x254f85;
  const _0x2ec77b = "" + _0x3a6337 + _0x49c486;
  const _0x1c3018 = config.developer || defaults.developer || "DIFASI";
  if (!_0x2ed02e.length) {
    return _0x6eff2f("🧑‍💻 *Menu Developer*\n\n" + ("Current: *" + _0x1c3018 + "*\n\n") + ("• `" + _0x2ec77b + " <new name>` — set name\n") + ("• `" + _0x2ec77b + " reset` — restore default"));
  }
  const _0x32e18e = _0x2ed02e.join(" ").trim();
  if (_0x32e18e.toLowerCase() === "reset" || _0x32e18e.toLowerCase() === "default") {
    config.developer = defaults.developer || "DIFASI";
    return _0x6eff2f("✅ Developer name reset to *" + config.developer + "*.");
  }
  if (_0x32e18e.length > MAX_LEN) {
    return _0x6eff2f("❌ Name too long — max " + MAX_LEN + " characters.");
  }
  if (!_0x32e18e.replace(/[\s]+/g, " ").trim()) {
    return _0x6eff2f("❌ Please provide a valid name.");
  }
  const _0x41d264 = _0x32e18e.replace(/\s+/g, " ");
  config.developer = _0x41d264;
  return _0x6eff2f("✅ Developer name set to *" + _0x41d264 + "*.");
};