const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module.exports = async _0x1c0e56 => {
  const {
    reply: _0x5a94bc,
    jid: _0x5dc6a8,
    fromGroup: _0x37ac06
  } = _0x1c0e56;
  if (!_0x37ac06) {
    return _0x5a94bc("❌ This command can only be used in groups!");
  }
  const _0x2cd993 = normalizeJid(_0x5dc6a8);
  if (!hasPendingKick(_0x2cd993)) {
    return _0x5a94bc("✅ No pending kick operation to cancel.");
  }
  const _0x31a284 = getPendingKick(_0x2cd993);
  clearTimeout(_0x31a284.timeout);
  removePendingKick(_0x2cd993);
  await _0x5a94bc("✅ *Kick operation cancelled!*\n😮‍💨 Those inactive users are safe... for now.\n*Note:* " + _0x31a284.count + " users were spared.");
};