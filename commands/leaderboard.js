const {
  getTopUsers,
  getUserRank,
  getBalance,
  getUserLid
} = require("../lib/cloudEconomy");
const medals = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟"];
module.exports = async _0x5ab95e => {
  const {
    reply: _0x3caf18,
    sender: _0x30d941
  } = _0x5ab95e;
  const _0x35851b = await getTopUsers(100);
  if (!_0x35851b.length) {
    return _0x3caf18("❌ No economy data yet.");
  }
  const _0x1000eb = getUserLid(_0x30d941);
  const _0x143773 = await getUserRank(_0x1000eb);
  const _0x5a8d57 = await getBalance(_0x1000eb);
  const _0x496e9c = [];
  const _0x13696b = _0x35851b.slice(0, 10).map((_0x3f2243, _0x5b16a4) => {
    const _0x16b6b5 = _0x3f2243.lid;
    const _0x3fb0c6 = _0x16b6b5.replace(/@.*/, "");
    _0x496e9c.push(_0x16b6b5);
    return medals[_0x5b16a4] + " @" + _0x3fb0c6 + " — $" + _0x3f2243.balance.toLocaleString();
  }).join("\n");
  const _0x1092b3 = _0x1000eb.replace(/@.*/, "");
  _0x496e9c.push(_0x1000eb);
  await _0x3caf18({
    text: "🏆 Leaderboard\n" + _0x13696b + "\n\n📊 Your position: #" + _0x143773 + " — $" + _0x5a8d57.balance.toLocaleString(),
    mentions: _0x496e9c
  });
};