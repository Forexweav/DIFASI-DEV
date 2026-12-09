const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x1c4a02 => {
  const {
    sock: _0x362972,
    jid: _0x10a277,
    reply: _0x4e2bb7,
    fromGroup: _0x3bdbf3,
    isSudo: _0x3a975b,
    sender: _0x1b1ce8
  } = _0x1c4a02;
  if (!_0x3bdbf3) {
    return _0x4e2bb7("❌ Groups only!");
  }
  const _0x57d19c = await isBotAdmin(_0x362972, _0x10a277);
  if (!_0x57d19c) {
    return _0x4e2bb7("❌ _Bot must be admin!_");
  }
  const _0x15ba87 = await isSenderAdmin(_0x362972, _0x10a277, _0x1b1ce8);
  if (!_0x3a975b && !_0x15ba87) {
    return _0x4e2bb7("❌ _Admins only!_");
  }
  try {
    const _0x562d91 = await _0x362972.groupMetadata(_0x10a277);
    const _0x2626d3 = jidToNum(_0x362972.user?.id || "");
    const _0x4e1a62 = _0x562d91.participants.filter(_0xc10613 => {
      const _0x238b57 = jidToNum(_0xc10613.id || "");
      const _0x226923 = _0xc10613.admin === "superadmin";
      const _0x304f2a = _0x238b57 === _0x2626d3;
      return !_0x226923 && !_0x304f2a;
    }).map(_0x53a5f4 => _0x53a5f4.id);
    if (!_0x4e1a62.length) {
      return _0x4e2bb7("ℹ️ _No members to kick!_");
    }
    await _0x4e2bb7("🚫 *KICK ALL*\n⏳ _Kicking " + _0x4e1a62.length + " members..._\n");
    let _0x4fa6a2 = 0;
    let _0x4104f9 = 0;
    const _0x1b2887 = 5;
    for (let _0x585f0f = 0; _0x585f0f < _0x4e1a62.length; _0x585f0f += _0x1b2887) {
      const _0x279539 = _0x4e1a62.slice(_0x585f0f, _0x585f0f + _0x1b2887);
      try {
        await _0x362972.groupParticipantsUpdate(_0x10a277, _0x279539, "remove");
        _0x4fa6a2 += _0x279539.length;
      } catch (_0x5de050) {
        _0x4104f9 += _0x279539.length;
      }
      if (_0x585f0f + _0x1b2887 < _0x4e1a62.length) {
        await new Promise(_0x3898cc => setTimeout(_0x3898cc, 1500));
      }
    }
    await _0x4e2bb7("🚫 *KICK ALL — DONE*\n✅ *Kicked:* " + _0x4fa6a2 + "\n" + (_0x4104f9 > 0 ? "❌ *Failed:* " + _0x4104f9 + "\n" : "") + "🛡️ _Creators + bot preserved_\n");
  } catch (_0xc9cf97) {
    await _0x4e2bb7("❌ _Failed: " + _0xc9cf97.message + "_");
  }
};