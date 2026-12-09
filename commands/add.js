const {
  isBotAdmin,
  numToJid,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x457bb2 => {
  const {
    reply: _0x48afdb,
    sock: _0x52c47b,
    jid: _0x179d16,
    fromGroup: _0x22ac20,
    args: _0x3843bc,
    isSudo: _0x42129f,
    sender: _0x1adcbd
  } = _0x457bb2;
  if (!_0x22ac20) {
    return _0x48afdb("❌ This command can only be used in groups!");
  }
  if (!_0x42129f) {
    return _0x48afdb("❌ Only owner and sudo users can use this command!");
  }
  const _0x32587b = await isBotAdmin(_0x52c47b, _0x179d16);
  const _0xa75750 = _0x3843bc[0]?.replace(/[^0-9]/g, "");
  if (!_0xa75750) {
    return _0x48afdb("❌ Provide a number to add!\n_Example: .add +256700000000_");
  }
  const _0x21dd69 = numToJid(_0xa75750);
  try {
    const _0x208c6d = await _0x52c47b.groupParticipantsUpdate(_0x179d16, [_0x21dd69], "add");
    const _0x487e5e = _0x208c6d?.[0]?.status;
    if (_0x487e5e === "200") {
      return _0x48afdb("➕ *ADDED*\n✅ *+" + _0xa75750 + "* has been added!\n" + (_0x32587b ? "" : "ℹ️ _Added without admin rights (group allows it)_\n") + "");
    } else if (_0x487e5e === "403") {
      return _0x48afdb("➕ *ADD*\n❌ *+😌 *+⚠️ Could not add *+❌ Failed to add: " + _0xa75750 + "* has privacy settings on\nℹ️ _They need to join via invite link_\n");
    } else if (_0x487e5e === "409") {
      return _0x48afdb("➕ *ADD*\n❌ *+😌 *+⚠️ Could not add *+❌ Failed to add: " + _0xa75750 + "* is already in the group!\n");
    } else {
      return _0x48afdb("➕ *ADD*\n❌ *+😌 *+⚠️ Could not add *+❌ Failed to add: " + _0xa75750 + "*\n" + (_0x32587b ? "❌ _Unknown error (status: " + _0x487e5e + ")_\n" : "ℹ️ _I may need admin rights in this group_\n") + "");
    }
  } catch (_0x9cbe82) {
    return _0x48afdb("➕ *ADD*\n❌ *+😌 *+⚠️ Could not add *+❌ Failed to add: " + _0x9cbe82.message + "\n" + (_0x32587b ? "" : "ℹ️ _Try making me an admin, or check if group allows member invites_\n") + "");
  }
};