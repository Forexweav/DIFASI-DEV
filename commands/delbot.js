module.exports = async _0x300278 => {
  const {
    reply: _0x1bded1,
    args: _0x289821,
    isMaster: _0x412440,
    isOwner: _0x78e338,
    manager: _0x521514
  } = _0x300278;
  if (!_0x412440) {
    return _0x1bded1("❌ Command Restricted To Master bot only.");
  }
  if (!_0x78e338) {
    return _0x1bded1("❌ Command Restricted To Master owner only.");
  }
  const _0x1aed33 = _0x289821[0]?.trim();
  if (!_0x1aed33) {
    return _0x1bded1("❌ Usage: .delbot <botID>");
  }
  const _0x5a0ea2 = await _0x521514.deleteBot(_0x1aed33);
  if (!_0x5a0ea2) {
    return _0x1bded1("❌ Error : BotID not found.");
  }
  return _0x1bded1("✅Success " + _0x1aed33 + " Terminated 🚮.");
};