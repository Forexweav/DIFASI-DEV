module.exports = async _0xd29430 => {
  const {
    reply: _0x26e527,
    isMaster: _0x5653ab,
    isOwner: _0x9eca98,
    manager: _0x58b5fe
  } = _0xd29430;
  if (!_0x5653ab) {
    return _0x26e527("❌ Command Restricted To Master bot only.");
  }
  if (!_0x9eca98) {
    return _0x26e527("❌Command Restricted To Master owner only.");
  }
  await _0x58b5fe.deleteAllBots();
  return _0x26e527("✅ All sub-bots Terminated 🚮.");
};