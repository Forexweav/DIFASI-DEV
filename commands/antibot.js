'use strict';

const {
  isBotAdmin,
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x3898e0 => {
  const {
    reply: _0x29f5dd,
    jid: _0x5d04d9,
    fromGroup: _0x3969b4,
    args: _0x242648,
    isSudo: _0x2cd2f6,
    sock: _0x28b0a4
  } = _0x3898e0;
  if (!_0x3969b4) {
    return _0x29f5dd("❌ This command can only be used in groups!");
  }
  if (!_0x2cd2f6) {
    return _0x29f5dd("❌ Only sudo/owner can use this command!");
  }
  const _0x32d4b9 = await isBotAdmin(_0x28b0a4, _0x5d04d9);
  if (!_0x32d4b9) {
    return _0x29f5dd("🛡️ *ANTI BOT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n❌ Usage: *.antibot <action> on/off*\n*Actions:*\n• warn   — Warn (3 = kick)\n• delete — Silent delete only\n• remove — Delete + message + kick\n• kick   — Silent kick only\n📍 *Current:* ");
  }
  const _0xa83d45 = _0x242648[0]?.toLowerCase();
  const _0x2d1ff7 = _0x242648[1]?.toLowerCase();
  const _0x406498 = ["warn", "delete", "kick", "remove"];
  const _0x1579b2 = ["on", "off"];
  if (!_0xa83d45 || !_0x406498.includes(_0xa83d45) || !_0x2d1ff7 || !_0x1579b2.includes(_0x2d1ff7)) {
    const _0x2e9b8e = getGroupSettings(_0x5d04d9);
    return _0x29f5dd("🛡️ *ANTI BOT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n❌ Usage: *.antibot <action> on/off*\n*Actions:*\n• warn   — Warn (3 = kick)\n• delete — Silent delete only\n• remove — Delete + message + kick\n• kick   — Silent kick only\n📍 *Current:* " + (_0x2e9b8e.antibot ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x2e9b8e.antibotAction || "warn") + "\n_Example: .antibot warn on_\n");
  }
  saveGroupSettings(_0x5d04d9, {
    antibot: _0x2d1ff7 === "on",
    antibotAction: _0xa83d45
  });
  await _0x29f5dd("🛡️ *ANTI BOT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n❌ Usage: *.antibot <action> on/off*\n*Actions:*\n• warn   — Warn (3 = kick)\n• delete — Silent delete only\n• remove — Delete + message + kick\n• kick   — Silent kick only\n📍 *Current:* " + (_0x2d1ff7 === "on" ? "✅ *ON* — Action: *" + _0xa83d45.toUpperCase() + "*\n_Bot‑like behaviour will be " + (_0xa83d45 === "warn" ? "warned (3 = kick)" : _0xa83d45 === "delete" ? "silently deleted" : _0xa83d45 === "kick" ? "silently kicked" : "deleted + user kicked") + "_\n" : "❌ *OFF* — Bot detection disabled\n"));
};