const {
  getBalance,
  getUserLid
} = require("../lib/cloudEconomy");
const {
  resolveTarget
} = require("../lib/resolveTarget");
module.exports = async _0x1fd725 => {
  const {
    reply: _0x5c9bfe,
    sock: _0x4de940,
    msg: _0x180c8d,
    sender: _0x4977d0,
    mentions: _0x4629df,
    quoted: _0x3763ce,
    args: _0x396df8
  } = _0x1fd725;
  let _0x57def0 = getUserLid(_0x4977d0);
  let _0x221edf = _0x4977d0;
  let _0x28303d = true;
  if (_0x4629df?.[0] || _0x3763ce?.sender) {
    const _0x3453c6 = await resolveTarget(_0x396df8, _0x3763ce, _0x180c8d, _0x4de940, _0x180c8d.key.remoteJid);
    if (_0x3453c6?.displayJid) {
      _0x57def0 = getUserLid(_0x3453c6.jid);
      _0x221edf = _0x3453c6.displayJid;
      _0x28303d = false;
    }
  }
  const _0x456d4c = await getBalance(_0x57def0);
  const _0x2de7dc = _0x57def0.replace(/@.*/, "");
  await _0x5c9bfe({
    text: "💰 Balance: $" + _0x456d4c.balance.toLocaleString() + "\n" + (_0x28303d ? "💡 Earn with .daily and .work" : "@" + _0x2de7dc),
    mentions: [_0x221edf]
  });
};