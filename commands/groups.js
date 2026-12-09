const config = require("../config");
module.exports = async _0x289cc8 => {
  const {
    reply: _0x16d430,
    isSudo: _0x44eb26
  } = _0x289cc8;
  if (!_0x44eb26) {
    return _0x16d430("❌ Only sudo/owner can use this command!");
  }
  config.mode = "groups";
  await _0x16d430("👥 *GROUPS MODE*\n✅ Bot will now respond to *groups only*\n⚠️ DMs/inbox are now blocked\n");
};