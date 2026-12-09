const {
  readData,
  randItem
} = require("../lib/utils");
module.exports = async _0x1eb0ee => {
  const {
    reply: _0x3460a3
  } = _0x1eb0ee;
  const _0x5a8550 = readData("memes.json");
  if (!_0x5a8550.length) {
    return _0x3460a3("❌ No memes found!");
  }
  const {
    meme: _0x242c75
  } = randItem(_0x5a8550);
  await _0x3460a3("😂 *Meme*\n\n" + _0x242c75);
};