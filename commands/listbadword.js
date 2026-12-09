const {
  getGroupSettings
} = require("../lib/utils");
module.exports = async _0x3e91ad => {
  const {
    reply: _0x559dc4,
    jid: _0x378118,
    fromGroup: _0x31d83c
  } = _0x3e91ad;
  if (!_0x31d83c) {
    return _0x559dc4("❌ Command restricted to groups only");
  }
  const _0x13cd28 = getGroupSettings(_0x378118);
  const _0x52546b = _0x13cd28.customBadWords || [];
  if (!_0x52546b.length) {
    return _0x559dc4("❌ There are No bad words set");
  }
  await _0x559dc4("✅ Bad words (" + _0x52546b.length + "):\n" + _0x52546b.map((_0x3d91ec, _0x5b2937) => _0x5b2937 + 1 + ". " + _0x3d91ec).join("\n"));
};