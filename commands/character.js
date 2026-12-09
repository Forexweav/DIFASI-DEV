'use strict';

module.exports = async _0xebe813 => {
  const {
    sock: _0x52d3c6,
    jid: _0x180a19,
    msg: _0x362465,
    quoted: _0x1a0f06,
    reply: _0x578fc3
  } = _0xebe813;
  let _0x43ed7a = null;
  const _0x1c47ae = _0x362465.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
  if (_0x1c47ae.length > 0) {
    _0x43ed7a = _0x1c47ae[0];
  } else if (_0x1a0f06?.sender) {
    _0x43ed7a = _0x1a0f06.sender;
  }
  if (!_0x43ed7a) {
    return _0x578fc3("🔮 *Character Analysis*\n\nPlease mention someone or reply to their message to analyze their character!");
  }
  try {
    let _0x3d6dd3;
    try {
      _0x3d6dd3 = await _0x52d3c6.profilePictureUrl(_0x43ed7a, "image");
    } catch {
      _0x3d6dd3 = "https://i.imgur.com/2wzGhpF.jpeg";
    }
    const _0x1977a3 = ["Intelligent", "Creative", "Determined", "Ambitious", "Caring", "Charismatic", "Confident", "Empathetic", "Energetic", "Friendly", "Generous", "Honest", "Humorous", "Imaginative", "Independent", "Intuitive", "Kind", "Logical", "Loyal", "Optimistic", "Passionate", "Patient", "Persistent", "Reliable", "Resourceful", "Sincere", "Thoughtful", "Understanding", "Versatile", "Wise"];
    const _0x3eb19b = Math.floor(Math.random() * 3) + 3;
    const _0x269170 = [];
    while (_0x269170.length < _0x3eb19b) {
      const _0x4d1e5e = _0x1977a3[Math.floor(Math.random() * _0x1977a3.length)];
      if (!_0x269170.includes(_0x4d1e5e)) {
        _0x269170.push(_0x4d1e5e);
      }
    }
    const _0x1a3e8f = _0x269170.map(_0x36b3a3 => {
      const _0x5906f1 = Math.floor(Math.random() * 41) + 60;
      return "• *" + _0x36b3a3 + ":* " + _0x5906f1 + "%";
    });
    const _0x5321c6 = Math.floor(Math.random() * 21) + 80;
    const _0x1901bb = _0x43ed7a.split("@")[0];
    const _0x3e4c37 = "🔮 *CHARACTER ANALYSIS* 🔮\n\n" + ("👤 *User:* @" + _0x1901bb + "\n\n") + ("✨ *Key Traits:*\n" + _0x1a3e8f.join("\n") + "\n\n") + ("🎯 *Overall Rating:* " + _0x5321c6 + "%\n\n") + "_Note: This is a fun analysis and should not be taken seriously!_";
    await _0x52d3c6.sendMessage(_0x180a19, {
      image: {
        url: _0x3d6dd3
      },
      caption: _0x3e4c37,
      mentions: [_0x43ed7a]
    }, {
      quoted: _0x362465
    });
  } catch (_0x249211) {
    console.error("[CHARACTER_CMD]", _0x249211.message);
    return _0x578fc3("❌ Failed to analyze character! Try again later.");
  }
};