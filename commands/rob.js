const {
  getBalance,
  addBalance,
  getUserLid
} = require("../lib/cloudEconomy");
const {
  resolveTarget
} = require("../lib/resolveTarget");
const config = require("../config");
const defaults = require("../defaults");
const robCooldowns = new Map();
const ROB_COOLDOWN = 1800000;
module.exports = async _0x13bf59 => {
  const {
    reply: _0x42492f,
    sock: _0x4c8b81,
    msg: _0x2e9641,
    sender: _0x473669,
    mentions: _0xbfeaa5,
    quoted: _0x2c61dc,
    args: _0xa35b10
  } = _0x13bf59;
  let _0x47d68f = null;
  let _0x4f0bb5 = null;
  if (_0xbfeaa5?.[0] || _0x2c61dc?.sender) {
    const _0x9ecbd8 = await resolveTarget(_0xa35b10, _0x2c61dc, _0x2e9641, _0x4c8b81, _0x2e9641.key.remoteJid);
    if (_0x9ecbd8?.displayJid) {
      _0x47d68f = getUserLid(_0x9ecbd8.jid);
      _0x4f0bb5 = _0x9ecbd8.displayJid;
    }
  }
  if (!_0x47d68f || _0x47d68f === getUserLid(_0x473669)) {
    return _0x42492f("❌ Mention or reply to someone to rob.");
  }
  const _0x24792d = getUserLid(_0x473669);
  const _0x4e8345 = Date.now();
  const _0x5ea9ee = _0x24792d + ":rob";
  const _0x41ac47 = robCooldowns.get(_0x5ea9ee) || 0;
  if (_0x4e8345 - _0x41ac47 < ROB_COOLDOWN) {
    const _0x2dd40b = Math.floor((ROB_COOLDOWN - (_0x4e8345 - _0x41ac47)) / 60000);
    return _0x42492f("⏳ Lay low! Try again in " + _0x2dd40b + "m");
  }
  const _0x45ff80 = await getBalance(_0x24792d);
  const _0xce03e6 = await getBalance(_0x47d68f);
  if (_0xce03e6.balance < 100) {
    return _0x42492f({
      text: "💸 @" + _0x47d68f.replace(/@.*/, "") + " is broke!",
      mentions: [_0x4f0bb5]
    });
  }
  const _0xb4597a = config.robSuccessChance || defaults.robSuccessChance || 0.5;
  const _0x2360cc = Math.random() < _0xb4597a;
  if (_0x2360cc) {
    const _0x5acc27 = Math.floor(_0xce03e6.balance * (Math.random() * 0.3 + 0.1));
    await addBalance(_0x24792d, _0x5acc27);
    await addBalance(_0x47d68f, -_0x5acc27);
    robCooldowns.set(_0x5ea9ee, _0x4e8345);
    await _0x42492f({
      text: "🦹 @" + _0x24792d.replace(/@.*/, "") + " robbed @" + _0x47d68f.replace(/@.*/, "") + " of $" + _0x5acc27,
      mentions: [_0x473669, _0x4f0bb5]
    });
  } else {
    const _0x561518 = Math.floor(_0x45ff80.balance * 0.1);
    await addBalance(_0x24792d, -_0x561518);
    robCooldowns.set(_0x5ea9ee, _0x4e8345);
    await _0x42492f({
      text: "🚨 @" + _0x24792d.replace(/@.*/, "") + " got caught! Fine -$" + _0x561518,
      mentions: [_0x473669]
    });
  }
};