const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x44c9c8 => {
  const {
    reply: _0x52d689,
    jid: _0x113e02,
    fromGroup: _0x58f561,
    args: _0x3c39c2,
    isSudo: _0x11186b
  } = _0x44c9c8;
  if (!_0x58f561) {
    return _0x52d689("❌ Groups only!");
  }
  if (!_0x11186b) {
    return _0x52d689("❌ Owner/sudo only!");
  }
  const _0x21c1d4 = _0x3c39c2[0]?.toLowerCase();
  if (!_0x21c1d4) {
    const _0x35d059 = getGroupSettings(_0x113e02);
    return _0x52d689("👋 *GOODBYE*\n📍 *Status:* " + (_0x35d059.goodbye ? "ON ✅" : "OFF ❌") + "\n*Usage:*\n.goodbye on\n.goodbye off\n.goodbye set Your message\n.goodbye reset\n*Variables:*\n{user} — mention member\n{group} — group name\n{desc} — group description\n{count} — remaining members\n");
  }
  if (_0x21c1d4 === "on") {
    saveGroupSettings(_0x113e02, {
      goodbye: true
    });
    return _0x52d689("✅ _Goodbye messages enabled!_");
  }
  if (_0x21c1d4 === "off") {
    saveGroupSettings(_0x113e02, {
      goodbye: false
    });
    return _0x52d689("❌ _Goodbye messages disabled!_");
  }
  if (_0x21c1d4 === "reset") {
    saveGroupSettings(_0x113e02, {
      goodbyeMsg: null
    });
    return _0x52d689("✅ _Goodbye message reset to default!_");
  }
  if (_0x21c1d4 === "set") {
    const _0x4106de = _0x3c39c2.slice(1).join(" ").trim();
    if (!_0x4106de) {
      return _0x52d689("❌ _Provide a message! Example: .goodbye set Goodbye {user}!_");
    }
    saveGroupSettings(_0x113e02, {
      goodbye: true,
      goodbyeMsg: _0x4106de
    });
    return _0x52d689("✅ _Goodbye message set!_\n_" + _0x4106de + "_");
  }
  return _0x52d689("❌ _Usage: .goodbye on/off/set/reset_");
};