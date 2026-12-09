const {
  saveGroupSettings,
  getGroupSettings
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0xdf4a0a => {
  const {
    reply: _0x29e01d,
    jid: _0x46a67e,
    fromGroup: _0x412951,
    args: _0x53ba3b,
    isSudo: _0x1657b1
  } = _0xdf4a0a;
  if (!_0x412951) {
    return _0x29e01d("❌ This command can only be used in groups!");
  }
  if (!_0x1657b1) {
    return _0x29e01d("❌ Only sudo/owner can use this command!");
  }
  const _0x509223 = _0x53ba3b[0]?.toLowerCase().trim();
  if (!_0x509223) {
    return _0x29e01d("❌ Provide a word to add!\n_Example: .addbadword badword_");
  }
  if (_0x509223.length < 2) {
    return _0x29e01d("❌ Word too short! Minimum 2 characters.");
  }
  if (_0x509223.length > 30) {
    return _0x29e01d("❌ Word too long! Maximum 30 characters.");
  }
  const _0x446675 = getGroupSettings(_0x46a67e);
  const _0x2f1dad = _0x446675.customBadWords || [];
  if (_0x2f1dad.includes(_0x509223)) {
    return _0x29e01d("🤬 *BAD WORD LIST*\n⚠️ *\"" + _0x509223 + "\"* is already listed!\n📋 *Total words:* " + _0x2f1dad.length + "\n> *_" + (config.botName || defaults.botName || "DIFASI BOT") + "_*");
  }
  _0x2f1dad.push(_0x509223);
  saveGroupSettings(_0x46a67e, {
    customBadWords: _0x2f1dad
  });
  await _0x29e01d("🤬 *BAD WORD ADDED*\n✅ *Added:* \"" + _0x509223 + "\"\n" + _0x2f1dad.length + "\n💡 Enable with *.antibadword warn on*\n\n");
};