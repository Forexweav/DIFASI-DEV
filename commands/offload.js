module.exports = async _0x23d0c8 => {
  const {
    reply: _0xf1be7f,
    args: _0x2e6076,
    isMaster: _0x323e44,
    isOwner: _0x4d2408,
    manager: _0x34abeb
  } = _0x23d0c8;
  if (!_0x323e44) {
    return _0xf1be7f("❌ Command Restricted To Master bot only.");
  }
  if (!_0x4d2408) {
    return _0xf1be7f("❌Command Restricted Master owner only.");
  }
  const _0x43dfca = _0x2e6076[0]?.trim();
  if (!_0x43dfca) {
    return _0xf1be7f("❌ Usage: .offload <botID>");
  }
  const _0x35b1a7 = await _0x34abeb.offloadBotMedia(_0x43dfca);
  if (_0x35b1a7 === null) {
    return _0xf1be7f("❌ Error : Bot not found.");
  }
  return _0xf1be7f("✅ Cleared " + _0x35b1a7 + " media items for " + _0x43dfca + ".");
};