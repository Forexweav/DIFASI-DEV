const {
  randInt
} = require("../lib/utils");
module.exports = async _0x7a0087 => {
  const {
    reply: _0x586081
  } = _0x7a0087;
  const _0x15dad6 = randInt(0, 1);
  const _0x2ce287 = _0x15dad6 === 0 ? "HEADS" : "TAILS";
  const _0x34c18f = _0x15dad6 === 0 ? "🪙" : "💿";
  await _0x586081("🪙 *COIN FLIP*\n" + _0x34c18f + " *Result:* " + _0x2ce287 + "\n_Flip again with .coin_\n");
};