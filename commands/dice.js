const {
  randInt
} = require("../lib/utils");
module.exports = async _0x34162b => {
  const {
    reply: _0x379a14
  } = _0x34162b;
  const _0x2076a6 = randInt(1, 6);
  const _0x371a9d = {
    1: "⚀",
    2: "⚁",
    3: "⚂",
    4: "⚃",
    5: "⚄",
    6: "⚅"
  };
  const _0x542df7 = _0x2076a6 === 6 ? "🎉 Maximum roll! Lucky you!" : _0x2076a6 === 1 ? "😬 Minimum roll! Better luck next time!" : "🎲 Roll again with .dice";
  await _0x379a14("🎲 *DICE ROLL*\n" + _0x371a9d[_0x2076a6] + " *You rolled:* " + _0x2076a6 + "\n" + _0x542df7 + "\n");
};