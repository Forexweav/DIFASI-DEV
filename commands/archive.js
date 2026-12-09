module.exports = async _0x19dbd4 => {
  const {
    reply: _0x483b4b,
    sock: _0xd2376b,
    jid: _0x405fa4,
    msg: _0x216cd8,
    isOwner: _0x355cd3,
    isSudo: _0x2fbdca
  } = _0x19dbd4;
  if (!_0x355cd3 && !_0x2fbdca) {
    return _0x483b4b("❌ *Access Denied:* This command is restricted to the DIFASI BOT owner.");
  }
  await _0x483b4b("📦 *Processing archive request...*");
  try {
    await _0xd2376b.chatModify({
      archive: true,
      lastMessages: [{
        key: _0x216cd8.key,
        messageTimestamp: _0x216cd8.messageTimestamp
      }]
    }, _0x405fa4);
    const _0x36e3d0 = "\n📦 *CHAT ARCHIVED*\n\nThe current chat has been\nmoved to your archives.\n\n> _DIFASI BOT Security_";
    await _0x483b4b(_0x36e3d0);
  } catch (_0x28ae67) {
    console.error("[ARCHIVE] Error:", _0x28ae67.message);
    await _0x483b4b("❌ *System Error:* Failed to archive chat. (" + _0x28ae67.message + ")");
  }
};