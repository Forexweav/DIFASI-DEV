const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x3a6ace => {
  const {
    sock: _0x4ebf8b,
    reply: _0x10500d,
    quoted: _0x5bf6a0,
    isSudo: _0x1d736a
  } = _0x3a6ace;
  if (!_0x1d736a) {
    return _0x10500d("❌ Command Restricted to Owner/sudo only!");
  }
  const _0x25a5b9 = _0x5bf6a0?.message?.imageMessage;
  if (!_0x25a5b9) {
    return _0x10500d("❌ _That is not an Image ,Reply to an image!_");
  }
  try {
    const _0x42eb5b = await downloadContentFromMessage(_0x25a5b9, "image");
    const _0x16906c = [];
    for await (const _0x4bec16 of _0x42eb5b) {
      _0x16906c.push(_0x4bec16);
    }
    const _0xbe537c = Buffer.concat(_0x16906c);
    await _0x4ebf8b.updateProfilePicture(_0x4ebf8b.user.id, _0xbe537c);
    await _0x10500d("✅ _Profile Photo updated Successfully!_");
  } catch (_0x4ac97f) {
    await _0x10500d("❌ Failed to update profile photo: " + _0x4ac97f.message);
  }
};