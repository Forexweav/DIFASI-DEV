const {
  jidToNum
} = require("../lib/utils");
module.exports = async _0x858258 => {
  const {
    reply: _0x1fb31c,
    sock: _0x16d868,
    mentions: _0x5ed8b6,
    quoted: _0x655cec,
    isOwner: _0x2144a7,
    isSudo: _0x4a2f03
  } = _0x858258;
  if (!_0x2144a7 && !_0x4a2f03) {
    return _0x1fb31c("❌ Only owner and sudo users can use this command!");
  }
  let _0x466a44 = _0x5ed8b6?.[0] || null;
  if (!_0x466a44 && _0x655cec?.sender) {
    _0x466a44 = _0x655cec.sender;
  }
  if (!_0x466a44) {
    return _0x1fb31c("❌ Mention or reply to someone to unblock!\n_Example: .unblock @user_");
  }
  const _0x152a1c = jidToNum(_0x466a44);
  try {
    const _0x1a2fa5 = await _0x16d868.fetchBlocklist();
    const _0x54a005 = _0x1a2fa5.some(_0x512266 => _0x512266.replace(/:[0-9]+@/, "@") === _0x466a44.replace(/:[0-9]+@/, "@"));
    if (!_0x54a005) {
      return _0x1fb31c({
        text: "❎ _@" + _0x152a1c + " is already not blocked_",
        mentions: [_0x466a44]
      });
    }
    await _0x16d868.updateBlockStatus(_0x466a44, "unblock");
    await _0x1fb31c({
      text: " 👤 @" + _0x152a1c + " has been unblocked\n",
      mentions: [_0x466a44]
    });
  } catch (_0x5be026) {
    await _0x1fb31c("❌ Failed to unblock: " + _0x5be026.message);
  }
};