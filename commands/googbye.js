const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x4211cc => {
  const {
    reply: _0x37175b,
    jid: _0x1e5838,
    fromGroup: _0x38ff80,
    args: _0x254251,
    isSudo: _0x13e651
  } = _0x4211cc;
  if (!_0x38ff80) {
    return _0x37175b("❌ Groups only!");
  }
  if (!_0x13e651) {
    return _0x37175b("❌ Owner/sudo only!");
  }
  const _0x1dd25e = _0x254251[0]?.toLowerCase();
  if (!_0x1dd25e) {
    const _0x394712 = getGroupSettings(_0x1e5838);
    return _0x37175b("👋 *GOODBYE*\n📍 *Status:* " + (_0x394712.goodbye ? "ON ✅" : "OFF ❌") + "\n*Usage:*\n.goodbye on\n.goodbye off\n.goodbye set Your message\n.goodbye reset\n*Variables:*\n{user} — mention member\n{group} — group name\n{count} — remaining members\n");
  }
  if (_0x1dd25e === "on") {
    saveGroupSettings(_0x1e5838, {
      goodbye: true
    });
    return _0x37175b("✅ _Goodbye messages enabled!_");
  }
  if (_0x1dd25e === "off") {
    saveGroupSettings(_0x1e5838, {
      goodbye: false
    });
    return _0x37175b("❌ _Goodbye messages disabled!_");
  }
  if (_0x1dd25e === "reset") {
    saveGroupSettings(_0x1e5838, {
      goodbyeMsg: null
    });
    return _0x37175b("✅ _Goodbye message reset to default!_");
  }
  if (_0x1dd25e === "set") {
    const _0x1f93f9 = _0x254251.slice(1).join(" ").trim();
    if (!_0x1f93f9) {
      return _0x37175b("❌ _Provide a message! Example: .goodbye set Bye {user}!_");
    }
    saveGroupSettings(_0x1e5838, {
      goodbye: true,
      goodbyeMsg: _0x1f93f9
    });
    return _0x37175b("✅ _Goodbye message set!_\n_" + _0x1f93f9 + "_");
  }
  return _0x37175b("❌ _Usage: .goodbye on/off/set/reset_");
};