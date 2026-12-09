const config = require("../config");
const defaults = require("../defaults");
const SCOPE_MAP = {
  off: "off",
  dms: "dms",
  dm: "dms",
  gc: "groups",
  group: "groups",
  groups: "groups",
  all: "all",
  on: "all"
};
const SCOPE_LABEL = {
  off: "OFF",
  dms: "DMs only",
  groups: "Groups only",
  all: "Everywhere"
};
module.exports = async _0x12b2f8 => {
  const {
    reply: _0xb7ab8f,
    args: _0x3f99e2,
    isSudo: _0x470383,
    jid: _0x1210b
  } = _0x12b2f8;
  if (!_0x470383) {
    return _0xb7ab8f("❌ Owner/Sudo only!");
  }
  const _0x344e70 = (_0x3f99e2[0] || "").toLowerCase();
  const _0x2cd509 = Array.isArray(config.antideleteCustom) ? config.antideleteCustom.slice() : [];
  if (_0x344e70 === "add") {
    const _0x162f89 = _0x3f99e2[1]?.trim() || _0x1210b;
    if (_0x2cd509.includes(_0x162f89)) {
      return _0xb7ab8f("⚠️ " + _0x162f89 + " already in custom list");
    }
    _0x2cd509.push(_0x162f89);
    config.antideleteCustom = _0x2cd509;
    return _0xb7ab8f("✅ Added to antidelete custom list:\n" + _0x162f89);
  }
  if (_0x344e70 === "rem" || _0x344e70 === "remove") {
    const _0x574bc8 = _0x3f99e2[1]?.trim() || _0x1210b;
    if (!_0x2cd509.includes(_0x574bc8)) {
      return _0xb7ab8f("⚠️ " + _0x574bc8 + " is not in custom list");
    }
    config.antideleteCustom = _0x2cd509.filter(_0x4da353 => _0x4da353 !== _0x574bc8);
    return _0xb7ab8f("✅ Removed from antidelete custom list:\n" + _0x574bc8);
  }
  if (_0x344e70 === "list") {
    if (!_0x2cd509.length) {
      return _0xb7ab8f("📋 No custom chats set");
    }
    return _0xb7ab8f("📋 *Antidelete custom chats* (" + _0x2cd509.length + ")\n\n" + _0x2cd509.map((_0x4fa027, _0x2c1f40) => _0x2c1f40 + 1 + ". " + _0x4fa027).join("\n"));
  }
  if (_0x344e70 === "clear") {
    config.antideleteCustom = [];
    return _0xb7ab8f("✅ Custom chats cleared");
  }
  if (SCOPE_MAP[_0x344e70]) {
    const _0x28d36c = SCOPE_MAP[_0x344e70];
    config.antidelete = _0x28d36c;
    return _0xb7ab8f("✅ Antidelete: *" + SCOPE_LABEL[_0x28d36c] + "*");
  }
  const _0x2a5857 = config.antidelete ?? defaults.antidelete ?? "off";
  const _0x1e9951 = Array.isArray(config.antideleteCustom) ? config.antideleteCustom : [];
  return _0xb7ab8f("🤖 *ANTIDELETE MODE*\n\n• `.antidelete off` – disable globally\n• `.antidelete dms` – only private chats\n• `.antidelete gc` – only groups\n• `.antidelete all/on` – everywhere\n• `.antidelete add <jid>` – add custom chat\n• `.antidelete rem <jid>` – remove custom chat\n• `.antidelete list` – show custom chats\n• `.antidelete clear` – clear custom chats\n\nCustom chats don't respect modes\n\n" + ("📍 *Mode:* " + (SCOPE_LABEL[_0x2a5857] || "OFF") + "\n") + ("📋 *Custom chats:* " + _0x1e9951.length));
};