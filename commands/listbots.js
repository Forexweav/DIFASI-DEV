module.exports = async _0x4339fb => {
  const {
    reply: _0x1c4561,
    isMaster: _0x4c8093,
    isOwner: _0x2760e2,
    manager: _0x2859fb
  } = _0x4339fb;
  if (!_0x4c8093) {
    return _0x1c4561("❌ Command Restricted To Master bot only.");
  }
  if (!_0x2760e2) {
    return _0x1c4561("❌ Command Restricted To Master owner only.");
  }
  const _0xc8cabf = _0x2859fb.listBots();
  if (!_0xc8cabf.length) {
    return _0x1c4561("⚠️No sub-bots connected Yet😇.");
  }
  const _0x4aa2b7 = await Promise.all(_0xc8cabf.map(async _0x300b46 => {
    const _0x3c8af1 = _0x2859fb.bots.get(_0x300b46);
    const _0x51ac2a = _0x3c8af1?.config?.ownerNumber || "?";
    return "• " + _0x300b46 + " — +" + _0x51ac2a;
  }));
  return _0x1c4561(_0x4aa2b7.join("\n"));
};