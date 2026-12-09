const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x2ec625 => {
  const {
    reply: _0x254cba,
    sock: _0x267084,
    jid: _0x287074,
    fromGroup: _0x604f85,
    sender: _0x443004,
    isSudo: _0x20318b
  } = _0x2ec625;
  if (!_0x604f85) {
    return _0x254cba("❌ This command can only be used in groups!");
  }
  const _0x2a3a4a = await isSenderAdmin(_0x267084, _0x287074, _0x443004);
  if (!_0x20318b && !_0x2a3a4a) {
    return _0x254cba("❌ Only admins can use this command!");
  }
  const _0x47ccf0 = await isBotAdmin(_0x267084, _0x287074);
  if (!_0x47ccf0) {
    return _0x254cba("❌ I need to be an admin to get the invite link!");
  }
  try {
    const _0x24786e = await _0x267084.groupInviteCode(_0x287074);
    const _0x394098 = "https://chat.whatsapp.com/" + _0x24786e;
    const _0x5e056a = await _0x267084.groupMetadata(_0x287074);
    await _0x254cba("🔗 *GROUP INVITE LINK*\n📛 *Group:* " + _0x5e056a.subject + "\n🔗 " + _0x394098 + "\n⚠️ _Share carefully — anyone with this link can join!_\n");
  } catch (_0x5bd4f0) {
    await _0x254cba("❌ Failed to get invite link: " + _0x5bd4f0.message);
  }
};