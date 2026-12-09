const {
  readData,
  randItem
} = require("../lib/utils");
module.exports = async _0x2b9809 => {
  const {
    reply: _0x1632a3,
    sender: _0x574030
  } = _0x2b9809;
  const _0x1f3555 = readData("truths.json");
  if (!_0x1f3555.length) {
    return _0x1632a3("❌ No truths found!");
  }
  const {
    truth: _0x15b698
  } = randItem(_0x1f3555);
  await _0x1632a3("🎯 *Truth or Dare — TRUTH*\n\n@" + _0x574030.split("@")[0] + ", answer honestly:\n\n❓ _" + _0x15b698 + "_");
};