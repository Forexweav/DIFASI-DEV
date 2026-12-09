const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x3d29a3 => {
  const {
    sock: _0x264e3e,
    jid: _0x2cad18,
    reply: _0x542f66,
    args: _0x7502df,
    fromGroup: _0x3bb19a,
    isSudo: _0x2334b3,
    sender: _0x22ba32
  } = _0x3d29a3;
  if (!_0x3bb19a) {
    return _0x542f66("❌ Groups only!");
  }
  const _0x201eba = await isBotAdmin(_0x264e3e, _0x2cad18);
  if (!_0x201eba) {
    return _0x542f66("❌ _Bot must be admin!_");
  }
  const _0x4d92e5 = await isSenderAdmin(_0x264e3e, _0x2cad18, _0x22ba32);
  if (!_0x2334b3 && !_0x4d92e5) {
    return _0x542f66("❌ _Admins only!_");
  }
  const _0x285bdb = _0x3d29a3.command;
  try {
    const _0x53c19d = await _0x264e3e.groupRequestParticipantsList(_0x2cad18);
    if (!_0x53c19d || !_0x53c19d.length) {
      return _0x542f66("ℹ️ _No pending join requests!_");
    }
    if (_0x285bdb === "approveall") {
      const _0x22835f = _0x53c19d.map(_0x216f66 => _0x216f66.jid);
      await _0x264e3e.groupRequestParticipantsUpdate(_0x2cad18, _0x22835f, "approve");
      return _0x542f66("✅ _Approved *" + _0x22835f.length + "* pending requests!_");
    }
    const _0x135ed0 = parseInt(_0x7502df[0]);
    if (!_0x7502df[0] || isNaN(_0x135ed0) || _0x135ed0 < 1) {
      return _0x542f66("✅ *APPROVE*\n📊 *Pending:* " + _0x53c19d.length + " requests\n*Usage:*\n.approve 5 — approve 5\n.approveall — approve all\n");
    }
    const _0x264943 = _0x53c19d.slice(0, _0x135ed0).map(_0x4d00ad => _0x4d00ad.jid);
    await _0x264e3e.groupRequestParticipantsUpdate(_0x2cad18, _0x264943, "approve");
    await _0x542f66("✅ _Approved *" + _0x264943.length + "/" + _0x53c19d.length + "* requests!_");
  } catch (_0x51f194) {
    await _0x542f66("❌ _Failed: " + _0x51f194.message + "_");
  }
};