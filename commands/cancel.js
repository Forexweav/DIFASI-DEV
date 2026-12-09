const {
  hasPendingKick,
  getPendingKick,
  removePendingKick,
  normalizeJid
} = require("../lib/activeHelper");
module.exports = async _0x2c603c => {
  const {
    reply: _0x39f69d,
    jid: _0x240213,
    fromGroup: _0x38cbac
  } = _0x2c603c;
  if (!_0x38cbac) {
    return _0x39f69d("❌ This command can only be used in groups!");
  }
  const _0x1b939e = normalizeJid(_0x240213);
  if (!hasPendingKick(_0x1b939e)) {
    return _0x39f69d("✅ No pending kick operation to cancel.");
  }
  const _0x25f06f = getPendingKick(_0x1b939e);
  clearTimeout(_0x25f06f.timeout);
  removePendingKick(_0x1b939e);
  await _0x39f69d("✅ *Kick operation cancelled!*\n😮‍💨 Those inactive users are safe... for now.\n*Note:* " + _0x25f06f.count + " users were spared.");
};