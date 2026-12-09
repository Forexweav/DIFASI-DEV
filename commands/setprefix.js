const config = require("../config");
const {
  loadDb
} = require("../lib/emojiCommand");
module.exports = async _0x4131ce => {
  const {
    reply: _0x531e58,
    args: _0x58197d,
    isSudo: _0xfd1c30
  } = _0x4131ce;
  if (!_0xfd1c30) {
    return _0x531e58("❌ Only sudo/owner can use this command!");
  }
  const _0x587b77 = _0x58197d[0]?.trim();
  if (!_0x587b77) {
    return _0x531e58("❌ Provide a new prefix!\nExample: .setprefix !\nNo prefix: .setprefix none");
  }
  if (_0x587b77 === ">" || _0x587b77 === "~") {
    return _0x531e58("❌ Invalid prefix!\n> is reserved for terminal executor\n~ is reserved for prefix reveal\nTry another prefix");
  }
  const _0x4385eb = loadDb();
  if (_0x4385eb[_0x587b77]) {
    return _0x531e58("❌ Prefix collision!\n" + (_0x587b77 + " is already mapped to *" + _0x4385eb[_0x587b77] + "* via .emojicmd\n") + ("Remove it first: .emojicmd del " + _0x587b77));
  }
  if (_0x587b77.length > 10) {
    return _0x531e58("❌ Prefix too long! Max 10 characters.");
  }
  const _0x4635b2 = config.prefix;
  const _0x48d42c = _0x587b77.toLowerCase() === "none";
  config.prefix = _0x48d42c ? "none" : _0x587b77;
  let _0xb84b4a = "Old: " + (_0x4635b2 === "none" ? "none (no prefix)" : _0x4635b2) + "\nNew: " + (_0x48d42c ? "none (no prefix)" : _0x587b77) + "\n";
  if (_0x48d42c) {
    _0xb84b4a += "Sigma Mode ON\nCommands work without prefix\nExample: menu, ping, help";
  } else {
    _0xb84b4a += "Commands now use prefix: " + _0x587b77 + "\nExample: " + _0x587b77 + "menu";
  }
  await _0x531e58(_0xb84b4a);
};