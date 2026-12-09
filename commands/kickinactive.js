const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
const {
  isActive,
  getInactiveUsers,
  setPendingKick,
  hasPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module.exports = async _0x4daa99 => {
  const {
    reply: _0x99fe38,
    sock: _0x7de2b0,
    jid: _0x3103cd,
    fromGroup: _0x4e2a4b,
    sender: _0x103e9f,
    isSudo: _0x21cf3c
  } = _0x4daa99;
  if (!_0x4e2a4b) {
    return _0x99fe38("❌ This command can only be used in groups!");
  }
  const _0x11e721 = normalizeJid(_0x3103cd);
  if (hasPendingKick(_0x11e721)) {
    return _0x99fe38("⏳ A kick operation is already pending for this group!\nUse `.cancelkickinactive` to cancel it first.");
  }
  const _0x1e5265 = await isSenderAdmin(_0x7de2b0, _0x3103cd, _0x103e9f);
  if (!_0x21cf3c && !_0x1e5265) {
    return _0x99fe38("❌ Only admins can use this command!");
  }
  const _0x4f8a24 = await isBotAdmin(_0x7de2b0, _0x3103cd);
  if (!_0x4f8a24) {
    return _0x99fe38("❌ I need to be an admin to kick members!");
  }
  if (!isActive(_0x3103cd)) {
    return _0x99fe38("⏸️ *Active counter is OFF*\nUse `.active on` to enable tracking first.");
  }
  const _0xfbc9ec = await getInactiveUsers(_0x7de2b0, _0x3103cd);
  if (_0xfbc9ec.length === 0) {
    return _0x99fe38("✅ No inactive users to kick!\nEveryone has sent at least one message.");
  }
  const _0x3f5543 = "⚠️ *KICK INACTIVE USERS*\n\n" + ("Kicking *" + _0xfbc9ec.length + "* inactive users in *5 seconds*...\n") + "_⚠️ Bot is unaware of users who sent messages before it was an admin or deployed_\nType `.cancelkickinactive` to stop this operation.";
  await _0x99fe38(_0x3f5543);
  const _0x43fcb9 = setTimeout(async () => {
    removePendingKick(_0x11e721);
    try {
      const _0x47ebea = await getInactiveUsers(_0x7de2b0, _0x3103cd);
      const _0x365fa4 = _0x47ebea.map(_0x2cd727 => _0x2cd727.jid);
      if (_0x365fa4.length === 0) {
        await _0x7de2b0.sendMessage(_0x3103cd, {
          text: "✅ No inactive users remaining to kick."
        });
        return;
      }
      for (let _0x42fe81 = 0; _0x42fe81 < _0x365fa4.length; _0x42fe81 += 10) {
        const _0x2e86ed = _0x365fa4.slice(_0x42fe81, _0x42fe81 + 10);
        await _0x7de2b0.groupParticipantsUpdate(_0x3103cd, _0x2e86ed, "remove");
        await new Promise(_0x15dfcf => setTimeout(_0x15dfcf, 1000));
      }
      await _0x7de2b0.sendMessage(_0x3103cd, {
        text: "✅ Kicked *" + _0x365fa4.length + "* inactive users.\n💬 They had 0 recorded messages."
      });
    } catch (_0x18d004) {
      await _0x7de2b0.sendMessage(_0x3103cd, {
        text: "❌ Failed to kick some users: " + _0x18d004.message
      });
    }
  }, 10000);
  setPendingKick(_0x11e721, {
    timeout: _0x43fcb9,
    startedBy: _0x103e9f,
    count: _0xfbc9ec.length,
    startedAt: Date.now(),
    originalJid: _0x3103cd
  });
};