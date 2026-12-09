const {
  readData,
  randItem
} = require("../lib/utils");
module.exports = async _0x438e65 => {
  const {
    reply: _0xb64c97,
    sender: _0x47629a,
    msg: _0x30fce4,
    sock: _0xe63775,
    jid: _0x3e0190
  } = _0x438e65;
  const _0x2da782 = readData("dares.json");
  if (!_0x2da782.length) {
    return _0xb64c97("❌ No dares found!");
  }
  const {
    dare: _0xc7e4a0
  } = randItem(_0x2da782);
  const _0x541f27 = _0x47629a.split("@")[0];
  await _0xb64c97({
    text: "┃ @" + _0x541f27 + " you must:\n┃\n┃ 💪 _" + _0xc7e4a0 + "_\n╰───────────────━⊷",
    mentions: [_0x47629a]
  });
};