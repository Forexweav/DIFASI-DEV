module.exports = async _0x191964 => {
  const {
    reply: _0x464656,
    isMaster: _0xd8644,
    isOwner: _0xbfbcc6,
    manager: _0x5d33e1
  } = _0x191964;
  if (!_0xd8644) {
    return _0x464656("❌Command Restricted To Master bot only.");
  }
  if (!_0xbfbcc6) {
    return _0x464656("❌ Command Restricted To Master owner only.");
  }
  const _0xe01b2b = _0x5d33e1.listBots();
  const _0x3a7ac0 = [];
  for (const _0x71cfd1 of _0xe01b2b) {
    const _0x3a52c1 = await _0x5d33e1.getBotStorageUsage(_0x71cfd1);
    _0x3a7ac0.push("• " + _0x71cfd1 + ": " + _0x3a52c1.mb + " MB (" + _0x3a52c1.files + " files)");
  }
  return _0x464656(_0x3a7ac0.join("\n") || "No sub-bots.");
};