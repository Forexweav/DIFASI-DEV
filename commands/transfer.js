const {
  transfer,
  getBalance,
  getUserLid
} = require("../lib/cloudEconomy");
const {
  resolveTarget
} = require("../lib/resolveTarget");
module.exports = async _0x23f349 => {
  const {
    reply: _0x38d7b7,
    sock: _0x2ebd17,
    msg: _0x409e1e,
    sender: _0x4454ac,
    mentions: _0x1a9445,
    quoted: _0x442ed6,
    args: _0x5174f7
  } = _0x23f349;
  if (!_0x1a9445?.[0] && !_0x442ed6?.sender) {
    return _0x38d7b7("❌ Mention someone to transfer to.");
  }
  const _0x3ed630 = parseInt(_0x5174f7[_0x5174f7.length - 1]);
  if (isNaN(_0x3ed630) || _0x3ed630 <= 0) {
    return _0x38d7b7("❌ Valid amount required.");
  }
  if (_0x3ed630 < 10) {
    return _0x38d7b7("❌ Minimum transfer is $10.");
  }
  const _0x466a2a = await resolveTarget(_0x5174f7, _0x442ed6, _0x409e1e, _0x2ebd17, _0x409e1e.key.remoteJid);
  if (!_0x466a2a?.displayJid) {
    return _0x38d7b7("❌ Could not resolve target.");
  }
  const _0x37ca11 = getUserLid(_0x4454ac);
  const _0x6d9033 = getUserLid(_0x466a2a.jid);
  const _0x32c67f = await transfer(_0x37ca11, _0x6d9033, _0x3ed630);
  if (!_0x32c67f) {
    return _0x38d7b7("❌ Insufficient balance.");
  }
  const _0x50a6c1 = await getBalance(_0x37ca11);
  await _0x38d7b7({
    text: "💸 Transferred $" + _0x3ed630 + " to @" + _0x6d9033.replace(/@.*/, "") + "\n💰 Your new balance: $" + _0x50a6c1.balance.toLocaleString(),
    mentions: [_0x4454ac, _0x466a2a.displayJid]
  });
};