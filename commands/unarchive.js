module.exports = async _0x2d53e6 => {
  const {
    reply: _0x12f30a,
    sock: _0x5378d1,
    jid: _0x33bc9f,
    msg: _0x32e3fa,
    isOwner: _0xd137b,
    isSudo: _0x1d8fa0
  } = _0x2d53e6;
  if (!_0xd137b && !_0x1d8fa0) {
    return _0x12f30a("❌ *Access Denied:* This command is restricted to the DIFASI BOT owner.");
  }
  await _0x12f30a("📂 *Processing unarchive request...*");
  try {
    await _0x5378d1.chatModify({
      archive: false,
      lastMessages: [{
        key: _0x32e3fa.key,
        messageTimestamp: _0x32e3fa.messageTimestamp
      }]
    }, _0x33bc9f);
    const _0x373503 = "╭───────────────━⊷\n┃ 📂 *CHAT UNARCHIVED*\n╰───────────────━⊷\n┃ The current chat has been\n┃ restored to the main inbox.\n╰───────────────━⊷\n> _DIFASI BOT Security_";
    await _0x12f30a(_0x373503);
  } catch (_0x1eab3d) {
    console.error("[UNARCHIVE] Error:", _0x1eab3d.message);
    await _0x12f30a("❌ *System Error:* Failed to unarchive chat. (" + _0x1eab3d.message + ")");
  }
};