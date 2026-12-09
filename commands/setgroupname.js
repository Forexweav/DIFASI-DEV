const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x41d21c => {
  const {
    reply: _0x56495f,
    sock: _0x5aa205,
    jid: _0x5e0240,
    fromGroup: _0x21f080,
    sender: _0x2f382f,
    args: _0x5b36f5,
    isSudo: _0x135c2e
  } = _0x41d21c;
  if (!_0x21f080) {
    return _0x56495f("❌ This command can only be used in groups!");
  }
  const _0x17c048 = await isSenderAdmin(_0x5aa205, _0x5e0240, _0x2f382f);
  if (!_0x135c2e && !_0x17c048) {
    return _0x56495f("❌ Only admins can use this command!");
  }
  const _0x5d6746 = await isBotAdmin(_0x5aa205, _0x5e0240);
  if (!_0x5d6746) {
    return _0x56495f("❌ I need to be an admin to change the group name!");
  }
  const _0x243514 = _0x5b36f5.join(" ").trim();
  if (!_0x243514) {
    return _0x56495f("❌ Provide a new group name!\n_Example: .setgroupname My Group_");
  }
  if (_0x243514.length > 100) {
    return _0x56495f("❌ Group name too long! Maximum 100 characters.");
  }
  try {
    await _0x5aa205.groupUpdateSubject(_0x5e0240, _0x243514);
    await _0x56495f("✅ _Mission Completed Successfully_");
  } catch (_0x5e104e) {
    await _0x56495f("❌ Failed to change group name: " + _0x5e104e.message);
  }
};