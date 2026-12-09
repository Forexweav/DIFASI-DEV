const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x4b06f8 => {
  const {
    sock: _0x5b4462,
    jid: _0x4dff86,
    reply: _0x15f15b,
    quoted: _0x27694d,
    fromGroup: _0x4852ef,
    isOwner: _0x21ee19,
    isSudo: _0x66649
  } = _0x4b06f8;
  if (!_0x4852ef) {
    return _0x15f15b("❌ _Please Use in a group!_");
  }
  if (!_0x66649) {
    const _0x5a3102 = await _0x5b4462.groupMetadata(_0x4dff86).catch(() => null);
    const _0x91e538 = _0x5b4462.user.id.split(":")[0] + "@s.whatsapp.net";
    const _0xfe484d = _0x5a3102?.participants?.find(_0x59d80a => _0x59d80a.id.includes(_0x91e538.split("@")[0]))?.admin;
    if (!_0xfe484d) {
      return _0x15f15b("❌ _You must be admin first!_");
    }
    const _0x126b75 = _0x4b06f8.sender;
    const _0x2a61ed = _0x5a3102?.participants?.find(_0x338812 => _0x338812.id.includes(_0x4b06f8.senderNum))?.admin;
    if (!_0x2a61ed && !_0x66649) {
      return _0x15f15b("❌ _You are not an Admin!_");
    }
  }
  const _0x4a8f1d = _0x27694d?.message?.imageMessage;
  if (!_0x4a8f1d) {
    return _0x15f15b("❌ _Reply to an image!_");
  }
  try {
    const _0x400e5b = await downloadContentFromMessage(_0x4a8f1d, "image");
    const _0x36fbe3 = [];
    for await (const _0x59fb33 of _0x400e5b) {
      _0x36fbe3.push(_0x59fb33);
    }
    const _0xb9fbe6 = Buffer.concat(_0x36fbe3);
    await _0x5b4462.updateProfilePicture(_0x4dff86, _0xb9fbe6);
    await _0x15f15b("✅ _Group icon updated!_");
  } catch (_0x57cae8) {
    await _0x15f15b("❌ Failed: " + _0x57cae8.message);
  }
};