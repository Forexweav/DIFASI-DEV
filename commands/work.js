const {
  getBalance,
  setBalance,
  updateCooldown,
  getUserLid
} = require("../lib/cloudEconomy");
const config = require("../config");
const defaults = require("../defaults");
const {
  randInt,
  randItem
} = require("../lib/utils");
const jobs = ["delivered packages 📦", "fixed computers 💻", "drove a taxi 🚕", "cooked at a restaurant 🍳", "taught students 📚", "sold vegetables at the market 🥦", "worked as a security guard 🛡️", "washed cars 🚗", "designed a website 🌐", "repaired phones 📱", "did graphic design 🎨", "wrote articles for a blog ✍️", "worked as a DJ 🎧", "cut hair at a barbershop 💈", "fixed motorbikes 🏍️"];
module.exports = async _0x27f629 => {
  const {
    reply: _0x3040b4,
    sender: _0x323a78
  } = _0x27f629;
  const _0x52ea14 = getUserLid(_0x323a78);
  const _0x4779f9 = await getBalance(_0x52ea14);
  const _0x5d548e = Date.now();
  const _0x327131 = 3600000;
  if (_0x4779f9.lastWork) {
    const _0x472869 = _0x5d548e - new Date(_0x4779f9.lastWork).getTime();
    if (_0x472869 < _0x327131) {
      const _0x56c695 = Math.floor((_0x327131 - _0x472869) / 60000);
      return _0x3040b4("⏳ Already worked! Try again in " + _0x56c695 + "m");
    }
  }
  const _0xc8d5fa = config.workMinReward || defaults.workMinReward || 10;
  const _0x27c0c4 = config.workMaxReward || defaults.workMaxReward || 100;
  const _0x353124 = randInt(_0xc8d5fa, _0x27c0c4);
  const _0x18186b = randItem(jobs);
  const _0x472157 = _0x4779f9.balance + _0x353124;
  await setBalance(_0x52ea14, _0x472157);
  await updateCooldown(_0x52ea14, "lastWork");
  const _0x2827be = _0x52ea14.replace(/@.*/, "");
  await _0x3040b4({
    text: "💼 @" + _0x2827be + " " + _0x18186b + " and earned +$" + _0x353124 + "\n" + ("💰 New balance: $" + _0x472157.toLocaleString() + "\n") + "⏰ Work again in 1 hour",
    mentions: [_0x323a78]
  });
};