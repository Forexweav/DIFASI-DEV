const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x53e956 => {
  const {
    reply: _0x59bfcb,
    jid: _0x358c53,
    fromGroup: _0x3e1584,
    args: _0x58564c,
    isSudo: _0x5b919d
  } = _0x53e956;
  if (!_0x3e1584) {
    return _0x59bfcb("❌ This works in groups only");
  }
  if (!_0x5b919d) {
    return _0x59bfcb("❌ Only sudo/owner can use this command");
  }
  const _0x55e50 = _0x58564c[0]?.toLowerCase().trim();
  if (!_0x55e50) {
    return _0x59bfcb("❌ Give a word to delete\nExample: .delbadword f***");
  }
  const _0x2531c5 = getGroupSettings(_0x358c53);
  let _0x1947fd = _0x2531c5.customBadWords || [];
  if (!_0x1947fd.includes(_0x55e50)) {
    return _0x59bfcb("❌ The Word provided was not found");
  }
  _0x1947fd = _0x1947fd.filter(_0xe7d44e => _0xe7d44e !== _0x55e50);
  saveGroupSettings(_0x358c53, {
    customBadWords: _0x1947fd
  });
  await _0x59bfcb("✅ Removed: \"" + _0x55e50 + "\"\n📋 Remaining: " + _0x1947fd.length);
};