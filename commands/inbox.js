const config = require("../config");
module.exports = async _0x17bbe5 => {
  const {
    reply: _0x3034b4,
    isSudo: _0x1195ea
  } = _0x17bbe5;
  if (!_0x1195ea) {
    return _0x3034b4("❌ Only sudo/owner can use this command!");
  }
  config.mode = "inbox";
  await _0x3034b4("📥 *INBOX MODE*\n✅ Bot will now respond to *DMs/inbox only*\n⚠️ Groups are now blocked\n");
};