module.exports = async _0x1374a7 => {
  const {
    reply: _0x5864ab,
    isMaster: _0xd06554,
    isOwner: _0x1afdc,
    manager: _0x3875be
  } = _0x1374a7;
  if (!_0xd06554) {
    return _0x5864ab("❌ Master bot only.");
  }
  if (!_0x1afdc) {
    return _0x5864ab("❌ Master owner only.");
  }
  let _0x511124 = 0;
  for (const _0xb39101 of _0x3875be.listBots()) {
    _0x511124 += await _0x3875be.offloadBotMedia(_0xb39101);
  }
  return _0x5864ab("✅ Cleared " + _0x511124 + " media items across all sub-bots.");
};