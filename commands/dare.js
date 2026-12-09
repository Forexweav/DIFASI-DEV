const {
  readData,
  randItem
} = require("../lib/utils");
module.exports = async _0x1bdfd6 => {
  const {
    reply: _0x2a9e3e,
    sender: _0x53098d,
    msg: _0x1ee877,
    sock: _0x30362d,
    jid: _0x3d1874
  } = _0x1bdfd6;
  const _0x471026 = readData("dares.json");
  if (!_0x471026.length) {
    return _0x2a9e3e("❌ No dares found!");
  }
  const {
    dare: _0x41fa00
  } = randItem(_0x471026);
  const _0x364633 = _0x53098d.split("@")[0];
  await _0x2a9e3e({
    text: "🔥 *TRUTH OR DARE — DARE*\n@" + _0x364633 + " you must:\n💪 _" + _0x41fa00 + "_\n",
    mentions: [_0x53098d]
  });
};