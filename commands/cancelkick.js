const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module.exports = async _0xdf9679 => {
  const {
    reply: _0x1f94fe,
    jid: _0x67133d,
    fromGroup: _0x430dde
  } = _0xdf9679;
  if (!_0x430dde) {
    return _0x1f94fe("❌ This command can only be used in groups!");
  }
  const _0x19a854 = normalizeJid(_0x67133d);
  if (!hasPendingKick(_0x19a854)) {
    return _0x1f94fe("✅ No pending kick operation to cancel.");
  }
  const _0x27b6f9 = getPendingKick(_0x19a854);
  clearTimeout(_0x27b6f9.timeout);
  removePendingKick(_0x19a854);
  await _0x1f94fe("✅ *Kick operation cancelled!*\n😮‍💨 Those inactive users are safe... for now.\n*Note:* " + _0x27b6f9.count + " users were spared.");
};