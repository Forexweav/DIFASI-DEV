const {
  isBotAdmin,
  isSenderAdmin,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x21bf44 => {
  const {
    reply: _0x4feeeb,
    sock: _0x5ceb06,
    jid: _0x4ad2c5,
    fromGroup: _0x2ab87f,
    sender: _0x9ec5e7,
    mentions: _0x50a4f8,
    quoted: _0x1df0d9,
    isSudo: _0x488cf7,
    botNumber: _0x99dc44
  } = _0x21bf44;
  if (!_0x2ab87f) {
    return _0x4feeeb("❌ This command can only be used in groups!");
  }
  if (!_0x488cf7) {
    return _0x4feeeb("❌ Only owner and sudo users can use this command!");
  }
  const _0x33d766 = await isBotAdmin(_0x5ceb06, _0x4ad2c5);
  if (!_0x33d766) {
    return _0x4feeeb("⬇️ *DEMOTE*\n❌ *I need to be an admin first!*\n");
  }
  let _0x37f913 = _0x50a4f8?.[0] || null;
  if (!_0x37f913 && _0x1df0d9?.sender) {
    _0x37f913 = _0x1df0d9.sender;
  }
  if (!_0x37f913) {
    return _0x4feeeb("❌ Mention or reply to someone!\n_Example: .demote @user_");
  }
  const _0x2bf8ff = _0x99dc44 || _0x5ceb06.user?.id || "unknown";
  const _0x1dd6ef = jidToNum(_0x37f913);
  if (_0x37f913 === _0x2bf8ff || _0x1dd6ef === jidToNum(_0x2bf8ff)) {
    return _0x4feeeb({
      text: "😌 _I am not an Admin here_",
      mentions: [_0x2bf8ff]
    });
  }
  const _0x364b80 = await isSenderAdmin(_0x5ceb06, _0x4ad2c5, _0x37f913);
  if (!_0x364b80) {
    return _0x4feeeb({
      text: "😌 _@" + _0x1dd6ef + " is not even an admin!_",
      mentions: [_0x37f913]
    });
  }
  try {
    await _0x5ceb06.groupParticipantsUpdate(_0x4ad2c5, [_0x37f913], "demote");
    return _0x4feeeb({
      text: "⬇️ *DEMOTED*\n✅ @" + _0x1dd6ef + " has been demoted!\n",
      mentions: [_0x37f913]
    });
  } catch (_0x3db204) {
    return _0x4feeeb("❌ Failed to demote: " + _0x3db204.message);
  }
};