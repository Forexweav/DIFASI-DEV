const activePranks = new Map();
module.exports = async _0x3d938b => {
  const {
    reply: _0x55e01c,
    sock: _0xc2340c,
    isSudo: _0x479372
  } = _0x3d938b;
  if (!_0x479372) {
    return _0x55e01c("❌ Only sudo/owner can use this command!");
  }
  if (activePranks.size === 0) {
    return _0x55e01c("😌 No active pranks running right now.");
  }
  let _0x4aff10 = 0;
  for (const [_0x4190cf, _0x1aaef5] of activePranks.entries()) {
    clearTimeout(_0x1aaef5.timeout);
    try {
      await _0xc2340c.sendPresenceUpdate("paused", _0x4190cf);
    } catch (_0x3dadd3) {}
    activePranks.delete(_0x4190cf);
    _0x4aff10++;
  }
  await _0x55e01c("✅ Successfully stopped *" + _0x4aff10 + "* active prank(s).");
};