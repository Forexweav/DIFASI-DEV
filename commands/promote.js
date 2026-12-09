const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module.exports = async _0xbff6ad => {
  const {
    reply: _0x277c7a,
    sock: _0x5aba43,
    jid: _0x592bc1,
    fromGroup: _0x4ed80e,
    mentions: _0x17d19f,
    quoted: _0x130beb,
    isSudo: _0x4ac6c4,
    botNumber: _0x54b446
  } = _0xbff6ad;
  if (!_0x4ed80e) {
    return _0x277c7a("❌ This command can only be used in groups!");
  }
  if (!_0x4ac6c4) {
    return _0x277c7a("❌ Only owner and sudo users can use this command!");
  }
  const _0x3d6780 = await isBotAdmin(_0x5aba43, _0x592bc1);
  if (!_0x3d6780) {
    return _0x277c7a("❌ I need to be an admin first!");
  }
  let _0x31da8d = _0x17d19f?.[0] || null;
  if (!_0x31da8d && _0x130beb?.sender) {
    _0x31da8d = _0x130beb.sender;
  }
  if (!_0x31da8d) {
    return _0x277c7a("❌ Mention or reply to someone!\n_Example: .promote @user_");
  }
  const _0xd67788 = _0x54b446 || _0x5aba43.user?.id || "unknown";
  const _0x1482c5 = jidToNum(_0x31da8d);
  if (_0x31da8d === _0xd67788 || _0x1482c5 === jidToNum(_0xd67788)) {
    return _0x277c7a({
      text: "😌 _I am already an Admin 😎_",
      mentions: [_0xd67788]
    });
  }
  const _0x4fd8a2 = await isSenderAdmin(_0x5aba43, _0x592bc1, _0x31da8d);
  if (_0x4fd8a2) {
    return _0x277c7a({
      text: "😌 _@" + _0x1482c5 + " is already an Admin 😎_",
      mentions: [_0x31da8d]
    });
  }
  try {
    await _0x5aba43.groupParticipantsUpdate(_0x592bc1, [_0x31da8d], "promote");
    return _0x277c7a({
      text: "✅ @" + _0x1482c5 + " has been promoted successfully!",
      mentions: [_0x31da8d]
    });
  } catch (_0x5714cb) {
    return _0x277c7a("❌ Failed to promote: " + _0x5714cb.message);
  }
};