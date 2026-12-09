'use strict';

const {
  getGroupSettings,
  saveGroupSettings,
  isBotAdmin
} = require("../lib/utils");
module.exports = async _0x200b85 => {
  const {
    reply: _0x558cf4,
    sock: _0x571f9c,
    jid: _0x11d449,
    fromGroup: _0x162800,
    args: _0x44b49b,
    isSudo: _0x36ef5d
  } = _0x200b85;
  if (!_0x162800) {
    return _0x558cf4("❌ This command can only be used in groups!");
  }
  if (!_0x36ef5d) {
    return _0x558cf4("❌ Only sudo/owner can use this command!");
  }
  const _0x240cac = await isBotAdmin(_0x571f9c, _0x11d449);
  if (!_0x240cac) {
    return _0x558cf4("❌ *I need to be an admin first!*");
  }
  const _0x15d756 = _0x44b49b[0]?.toLowerCase();
  if (!["on", "off"].includes(_0x15d756)) {
    const _0x241a83 = getGroupSettings(_0x11d449);
    return _0x558cf4("🛡️ *ANTI SPAM*\n\n*Usage:* .antispam on/off\n\n*Detects:*\n• Text velocity spam\n• Media spam (images, videos, docs)\n• Sticker spam\n\n*Logic:*\n• 3+ messages in 10s window\n• Average gap < 3 seconds = nuke\n• Instant kick, message sent after 4s\n\n━━━━━━━━━━━━━━━━━━━━\n📍 *Status:* " + (_0x241a83.antispam ? "✅ ON" : "❌ OFF"));
  }
  saveGroupSettings(_0x11d449, {
    antispam: _0x15d756 === "on"
  });
  const _0x3bee8f = _0x15d756 === "on" ? "✅" : "❌";
  await _0x558cf4(_0x3bee8f + " *ANTI SPAM* " + _0x15d756.toUpperCase() + "\n_Instant nuke on detection. Message deferred 4s._");
};