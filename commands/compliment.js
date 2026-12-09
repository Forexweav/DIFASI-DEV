const {
  readData,
  randItem,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x15d59a => {
  const {
    reply: _0x94ca60,
    mentions: _0x335363,
    quoted: _0x24b6ac,
    sender: _0x4e1ef9
  } = _0x15d59a;
  let _0x571c83 = _0x335363?.[0] || null;
  if (!_0x571c83 && _0x24b6ac?.sender) {
    _0x571c83 = _0x24b6ac.sender;
  }
  if (!_0x571c83) {
    return _0x94ca60("❌ Please mention or reply to someone to compliment!\n_Example: .compliment @user_");
  }
  const _0x52a9b4 = readData("compliments.json");
  if (!_0x52a9b4.length) {
    return _0x94ca60("❌ No compliments found!");
  }
  const _0x4ab8a7 = randItem(_0x52a9b4);
  const _0x1fa16d = jidToNum(_0x571c83);
  const _0x387396 = jidToNum(_0x4e1ef9);
  await _0x94ca60({
    text: "💙 *COMPLIMENT*\n@" + _0x387396 + " says to @" + _0x1fa16d + ":\n_" + _0x4ab8a7 + "_\n",
    mentions: [_0x571c83, _0x4e1ef9]
  });
};