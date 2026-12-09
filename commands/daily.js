const {
  getBalance,
  setBalance,
  getUserLid
} = require("../lib/cloudEconomy");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x41257b => {
  const {
    reply: _0x5a85a9,
    sender: _0x53f1d9
  } = _0x41257b;
  const _0x5edd10 = getUserLid(_0x53f1d9);
  const _0x9baa4c = await getBalance(_0x5edd10);
  const _0xeffb86 = Date.now();
  const _0x2d5e9d = 86400000;
  if (_0x9baa4c.lastDaily) {
    const _0x36f6b7 = _0xeffb86 - new Date(_0x9baa4c.lastDaily).getTime();
    if (_0x36f6b7 < _0x2d5e9d) {
      const _0x1099f2 = Math.floor((_0x2d5e9d - _0x36f6b7) / 3600000);
      const _0xdabd6c = Math.floor((_0x2d5e9d - _0x36f6b7) % 3600000 / 60000);
      return _0x5a85a9("⏳ Daily already claimed! Come back in " + _0x1099f2 + "h " + _0xdabd6c + "m");
    }
  }
  const _0x540a27 = config.dailyReward || defaults.dailyReward || 100;
  const _0x52d3ac = _0x9baa4c.balance + _0x540a27;
  await setBalance(_0x5edd10, _0x52d3ac);
  const _0x2a9268 = require("../lib/cloudEconomy").getDB?.() || null;
  require("../lib/cloudEconomy").updateCooldown?.(_0x5edd10, "lastDaily");
  const _0x148302 = _0x5edd10.replace(/@.*/, "");
  await _0x5a85a9({
    text: "🎁 Daily reward: +$" + _0x540a27 + "\n💰 New balance: $" + _0x52d3ac.toLocaleString() + "\n@" + _0x148302,
    mentions: [_0x53f1d9]
  });
};