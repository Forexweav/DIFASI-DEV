module.exports = async _0x26bc0a => {
  const {
    sock: _0x77cb42,
    jid: _0x1ac0aa,
    sender: _0x533426
  } = _0x26bc0a;
  try {
    await _0x77cb42.chatModify({
      clear: {
        messages: []
      }
    }, _0x1ac0aa);
    await _0x77cb42.sendMessage(_0x1ac0aa, {
      text: "🗑️ *Chat Cleared*\n\nHistory wiped on bot device.\nFresh start ✨",
      mentions: [_0x533426]
    });
  } catch (_0x164f9a) {
    await _0x77cb42.sendMessage(_0x1ac0aa, {
      text: "❌ Failed to clear chat\n" + _0x164f9a.message,
      mentions: [_0x533426]
    });
  }
};