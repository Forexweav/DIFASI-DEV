'use strict';

const STATE_WORDS = new Set(["on", "off", "enable", "enabled", "disable", "disabled", "true", "false", "yes", "no"]);
const ACTION_WORDS = new Set(["warn", "delete", "del", "kick", "remove", "rm"]);
const STATE_ALIAS = {
  enable: "on",
  enabled: "on",
  true: "on",
  yes: "on",
  disable: "off",
  disabled: "off",
  false: "off",
  no: "off"
};
const ACTION_ALIAS = {
  del: "delete",
  rm: "remove"
};
function parseEnforcerArgs(_0x9e1c1e, _0x78e5b4, _0x556545) {
  const _0x49a218 = Array.isArray(_0x9e1c1e) ? _0x9e1c1e : [];
  const _0xf0bf9d = _0x78e5b4 || {};
  const _0x4adf67 = String(_0x556545 || "");
  const _0xa43d53 = _0xf0bf9d[_0x4adf67 + "Action"] || "warn";
  if (!_0x49a218.length) {
    return {
      error: true,
      replyText: "❌ No option provided."
    };
  }
  const _0x44e690 = String(_0x49a218[0]).toLowerCase();
  if (_0x44e690 === "help" || _0x44e690 === "status") {
    return {
      error: true,
      replyText: "📖 *Available options:*"
    };
  }
  let _0x5764ef = null;
  let _0x59c6ec = null;
  const _0x5eefb1 = [];
  for (const _0x1cd98d of _0x49a218) {
    const _0x258552 = String(_0x1cd98d).toLowerCase();
    if (STATE_WORDS.has(_0x258552)) {
      _0x5764ef = STATE_ALIAS[_0x258552] || _0x258552;
      continue;
    }
    if (ACTION_WORDS.has(_0x258552)) {
      _0x59c6ec = ACTION_ALIAS[_0x258552] || _0x258552;
      continue;
    }
    _0x5eefb1.push(_0x1cd98d);
  }
  if (_0x5eefb1.length) {
    return {
      error: true,
      replyText: "❌ Unknown option" + (_0x5eefb1.length > 1 ? "s" : "") + ": *" + _0x5eefb1.join(", ") + "*"
    };
  }
  if (_0x59c6ec && !_0x5764ef) {
    return {
      enabled: true,
      action: _0x59c6ec
    };
  }
  if (_0x5764ef && !_0x59c6ec) {
    return {
      enabled: _0x5764ef === "on",
      action: _0xa43d53
    };
  }
  if (_0x5764ef && _0x59c6ec) {
    return {
      enabled: _0x5764ef === "on",
      action: _0x59c6ec
    };
  }
  return {
    error: true,
    replyText: "❌ Invalid usage."
  };
}
module.exports = {
  parseEnforcerArgs: parseEnforcerArgs
};