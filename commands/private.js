const config = require("../config");
module.exports = async _0xabca29 => {
  const {
    reply: _0x3017a3,
    isSudo: _0x30f3f2
  } = _0xabca29;
  if (!_0x30f3f2) {
    return _0x3017a3("❌ Only sudo/owner can use this command!");
  }
  config.mode = "private";
  await _0x3017a3(" ✅ Bot will now respond to *owner/sudo only*\n");
};