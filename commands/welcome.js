const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x5a5f8b => {
  const {
    reply: _0x406bc9,
    jid: _0x24a321,
    fromGroup: _0x111d12,
    args: _0x4275c1,
    isSudo: _0x65a5b3
  } = _0x5a5f8b;
  if (!_0x111d12) {
    return _0x406bc9("❌ Groups only!");
  }
  if (!_0x65a5b3) {
    return _0x406bc9("❌ Owner/sudo only!");
  }
  const _0x40bbeb = _0x4275c1[0]?.toLowerCase();
  if (!_0x40bbeb) {
    const _0x118568 = getGroupSettings(_0x24a321);
    return _0x406bc9("┃ 📍 *Status:* " + (_0x118568.welcome ? "ON ✅" : "OFF ❌") + "\n┃\n┃ *Usage:*\n┃ .welcome on\n┃ .welcome off\n┃ .welcome set Your message\n┃ .welcome reset\n┃\n┃ *Variables:*\n┃ {user} — mention member\n┃ {group} — group name\n┃ {desc} — group description\n┃ {count} — member count\n╰───────────────━⊷");
  }
  if (_0x40bbeb === "on") {
    saveGroupSettings(_0x24a321, {
      welcome: true
    });
    return _0x406bc9("✅ _Welcome messages enabled!_");
  }
  if (_0x40bbeb === "off") {
    saveGroupSettings(_0x24a321, {
      welcome: false
    });
    return _0x406bc9("❌ _Welcome messages disabled!_");
  }
  if (_0x40bbeb === "reset") {
    saveGroupSettings(_0x24a321, {
      welcomeMsg: null
    });
    return _0x406bc9("✅ _Welcome message reset to default!_");
  }
  if (_0x40bbeb === "set") {
    const _0x1e0398 = _0x4275c1.slice(1).join(" ").trim();
    if (!_0x1e0398) {
      return _0x406bc9("❌ _Provide a message! Example: .welcome set Welcome {user}!_");
    }
    saveGroupSettings(_0x24a321, {
      welcome: true,
      welcomeMsg: _0x1e0398
    });
    return _0x406bc9("✅ _Welcome message set!_\n_" + _0x1e0398 + "_");
  }
  return _0x406bc9("❌ _Usage: .welcome on/off/set/reset_");
};