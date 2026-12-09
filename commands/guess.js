const {
  randInt,
  jidToNum
} = require("../lib/utils");
const activeGames = new Map();
module.exports = async _0x493249 => {
  const {
    reply: _0x5ab4a2,
    jid: _0x1647ea,
    sender: _0x5d3bbd,
    args: _0x4c3539
  } = _0x493249;
  const _0x5f1331 = jidToNum(_0x5d3bbd);
  const _0x45e7b8 = parseInt(_0x4c3539[0]);
  if (!isNaN(_0x45e7b8)) {
    const _0x153c3f = activeGames.get(_0x1647ea);
    if (!_0x153c3f) {
      return _0x5ab4a2("❌ No active game! Start one with *.guess*");
    }
    _0x153c3f.attempts++;
    const {
      number: _0x1d3082,
      attempts: _0x330742,
      maxAttempts: _0xd11ab4
    } = _0x153c3f;
    const _0x3af4d4 = _0xd11ab4 - _0x330742;
    if (_0x45e7b8 === _0x1d3082) {
      activeGames.delete(_0x1647ea);
      return _0x5ab4a2({
        text: "🎉 *Correct!* @" + _0x5f1331 + " got it in *" + _0x330742 + "* attempt" + (_0x330742 > 1 ? "s" : "") + "!\n🔢 The number was *" + _0x1d3082 + "*",
        mentions: [_0x5d3bbd]
      });
    }
    if (_0x330742 >= _0xd11ab4) {
      activeGames.delete(_0x1647ea);
      return _0x5ab4a2("💀 *Game Over!*\nThe number was *" + _0x1d3082 + "*\nBetter luck next time! Try *.guess* again.");
    }
    const _0x5aa98d = _0x45e7b8 < _0x1d3082 ? "📈 Too LOW! Go higher!" : "📉 Too HIGH! Go lower!";
    return _0x5ab4a2(_0x5aa98d + "\n🎯 Attempts left: *" + _0x3af4d4 + "*");
  }
  if (activeGames.has(_0x1647ea)) {
    const _0x22c577 = activeGames.get(_0x1647ea);
    return _0x5ab4a2("🎮 A game is already active!\n🔢 Guess a number between *1–100*\n🎯 Attempts left: *" + (_0x22c577.maxAttempts - _0x22c577.attempts) + "*");
  }
  const _0x1832ca = randInt(1, 100);
  activeGames.set(_0x1647ea, {
    number: _0x1832ca,
    attempts: 0,
    maxAttempts: 7,
    startedBy: _0x5d3bbd
  });
  await _0x5ab4a2({
    text: "🎮 *GUESS THE NUMBER*\n@" + _0x5f1331 + " started a game!\n🔢 Guess a number between *1 and 100*\n🎯 You have *7 attempts*\n💬 Type *.guess <number>* to guess!\n_Example: .guess 50_\n",
    mentions: [_0x5d3bbd]
  });
};