module.exports = async _0x1f6e42 => {
  const {
    reply: _0x34a22c,
    args: _0x39877d,
    isMaster: _0x252b46,
    isOwner: _0x177989,
    manager: _0x443c5a
  } = _0x1f6e42;
  if (!_0x252b46) {
    return _0x34a22c("❌ Command Restricted To Master bot only.");
  }
  if (!_0x177989) {
    return _0x34a22c("❌ Commnad Restricted To Master owner only.");
  }
  const _0x3fc2b9 = _0x39877d[0]?.trim();
  if (!_0x3fc2b9) {
    return _0x34a22c("❌ Usage: .disconnect <botID>");
  }
  const _0xcf20 = await _0x443c5a.logoutBot(_0x3fc2b9);
  if (!_0xcf20) {
    return _0x34a22c("❌ Error : BotID not found.");
  }
  return _0x34a22c("✅ Success : " + _0x3fc2b9 + " disconnected & logged out.");
};