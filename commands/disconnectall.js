module.exports = async _0x4d3d97 => {
  const {
    reply: _0x517dc4,
    isMaster: _0x29a482,
    isOwner: _0x598fe3,
    manager: _0x7c5359
  } = _0x4d3d97;
  if (!_0x29a482) {
    return _0x517dc4("❌Command Restricted To Master bot only.");
  }
  if (!_0x598fe3) {
    return _0x517dc4("❌ Command Restricted To Master owner only.");
  }
  await _0x7c5359.logoutAllBots();
  return _0x517dc4("✅ All sub-bots Obliterated... Logged Out Successfully.");
};