const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
const {
  isActive,
  getTopActive
} = require("../lib/activeHelper");
module.exports = async _0x41c0a0 => {
  const {
    reply: _0x15ba39,
    sock: _0xd478f8,
    jid: _0x40e876,
    fromGroup: _0x21fb73,
    sender: _0x32c5d7,
    isSudo: _0x326ae5
  } = _0x41c0a0;
  if (!_0x21fb73) {
    return _0x15ba39("❌ This command can only be used in groups!");
  }
  const _0x1cfd49 = await isSenderAdmin(_0xd478f8, _0x40e876, _0x32c5d7);
  if (!_0x326ae5 && !_0x1cfd49) {
    return _0x15ba39("❌ Only admins can use this command!");
  }
  const _0x548dad = await isBotAdmin(_0xd478f8, _0x40e876);
  if (!_0x548dad) {
    return _0x15ba39("❌ I need to be an admin to promote members!");
  }
  if (!isActive(_0x40e876)) {
    return _0x15ba39("⏸️ *Active counter is OFF*\nUse `.active on` to enable tracking first.");
  }
  const _0x2b3ddc = getTopActive(_0x40e876, 3).filter(_0x377cdb => _0x377cdb.count > 0);
  if (_0x2b3ddc.length === 0) {
    return _0x15ba39("📊 No active users to promote yet!");
  }
  const _0x5de094 = await _0xd478f8.groupMetadata(_0x40e876);
  const _0x2ffd06 = new Set(_0x5de094.participants.filter(_0x4e31bf => _0x4e31bf.admin === "admin" || _0x4e31bf.admin === "superadmin").map(_0x23faca => jidToNum(_0x23faca.id)));
  const _0x4ee9f0 = [];
  const _0x4b5ef6 = [];
  const _0x14a399 = [];
  for (const _0x115086 of _0x2b3ddc) {
    _0x14a399.push(_0x115086.num + "@s.whatsapp.net");
    if (_0x2ffd06.has(_0x115086.num)) {
      _0x4b5ef6.push(_0x115086);
    } else {
      _0x4ee9f0.push(_0x115086);
    }
  }
  let _0x49f6d2 = "╭───────────────━⊷\n┃ ⭐ *PROACTIVE RESULTS*\n╰───────────────━⊷\n";
  if (_0x4ee9f0.length > 0) {
    const _0x2dfda0 = _0x4ee9f0.map(_0x10be67 => _0x10be67.num + "@s.whatsapp.net");
    try {
      await _0xd478f8.groupParticipantsUpdate(_0x40e876, _0x2dfda0, "promote");
      _0x49f6d2 += "✅ *Promoted (" + _0x4ee9f0.length + "):*\n";
      _0x4ee9f0.forEach((_0x4288ae, _0x36d6fb) => {
        const _0x5ddd54 = ["🥇", "🥈", "🥉"];
        _0x49f6d2 += _0x5ddd54[_0x36d6fb] + " @" + _0x4288ae.num + " — 💬" + _0x4288ae.count + " msgs\n";
      });
    } catch (_0xd6be03) {
      _0x49f6d2 += "❌ Failed to promote: " + _0xd6be03.message + "\n";
    }
  }
  if (_0x4b5ef6.length > 0) {
    _0x49f6d2 += "\n😎 *Already Admin (" + _0x4b5ef6.length + "):*\n";
    _0x4b5ef6.forEach((_0x47aa80, _0x5d766a) => {
      _0x49f6d2 += "• @" + _0x47aa80.num + " — 💬" + _0x47aa80.count + " msgs\n";
    });
  }
  await _0x15ba39({
    text: _0x49f6d2,
    mentions: _0x14a399
  });
};