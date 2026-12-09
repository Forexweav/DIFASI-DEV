const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x45c82f => {
  const {
    reply: _0x4396b6,
    sock: _0x1da5b5,
    jid: _0x3c10a2,
    sender: _0x507e31,
    fromGroup: _0x4b326e,
    isSudo: _0x3dd592
  } = _0x45c82f;
  if (!_0x4b326e) {
    return _0x4396b6("❌ This command can only be used in groups!");
  }
  const _0x1ec8eb = await isSenderAdmin(_0x1da5b5, _0x3c10a2, _0x507e31);
  if (!_0x3dd592 && !_0x1ec8eb) {
    return _0x4396b6("❌ Only admins can use this command!");
  }
  const _0x4081cf = await isBotAdmin(_0x1da5b5, _0x3c10a2);
  if (!_0x4081cf) {
    return _0x4396b6("❌ I need to be an admin to reset the group link!");
  }
  try {
    const _0x53ba2a = await _0x1da5b5.groupRevokeInvite(_0x3c10a2);
    await _0x4396b6("🔗 *LINK RESET*\n✅ Group link successfully reset!\n\n📌 *New Link:*\nhttps://chat.whatsapp.com/" + _0x53ba2a);
  } catch (_0x5a6bf8) {
    await _0x4396b6("❌ Failed to reset group link!\n_" + _0x5a6bf8.message + "_");
  }
};