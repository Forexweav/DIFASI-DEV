const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x107ad5 => {
  const {
    reply: _0x300f8b,
    sock: _0x488bf2,
    jid: _0x36d7c3,
    fromGroup: _0x2da566,
    sender: _0x2abccd,
    args: _0x50a6f2,
    isSudo: _0x48baa2
  } = _0x107ad5;
  if (!_0x2da566) {
    return _0x300f8b("❌ This command can only be used in groups!");
  }
  const _0x53a7c9 = await isSenderAdmin(_0x488bf2, _0x36d7c3, _0x2abccd);
  if (!_0x48baa2 && !_0x53a7c9) {
    return _0x300f8b("❌ Only admins can use this command!");
  }
  const _0x1eb95e = await isBotAdmin(_0x488bf2, _0x36d7c3);
  if (!_0x1eb95e) {
    return _0x300f8b("❌ I need to be an admin to change the group description!");
  }
  const _0x1b3001 = _0x50a6f2.join(" ").trim();
  if (!_0x1b3001) {
    return _0x300f8b("❌ Provide a new description!\n_Example: .setdesc Welcome to our group!_");
  }
  if (_0x1b3001.length > 500) {
    return _0x300f8b("❌ Description too long! Maximum 500 characters.");
  }
  try {
    await _0x488bf2.groupUpdateDescription(_0x36d7c3, _0x1b3001);
    await _0x300f8b("✅ _Mission Completed Successfully_");
  } catch (_0x34b08f) {
    await _0x300f8b("❌ Failed to update description: " + _0x34b08f.message);
  }
};