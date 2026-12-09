'use strict';

module.exports = async _0x1177be => {
  const {
    sock: _0x2a6e38,
    jid: _0x57d6e5,
    msg: _0x4ca1cd
  } = _0x1177be;
  const _0x5e2ff6 = ["🤍", "🩶", "🖤", "🤎", "🧡", "💛", "💚", "🩵", "💙", "💜", "🩷", "💓", "💗", "💖", "💘", "💝", "💟", "💕", "💞", "❣️", "❤️", "❤️‍🔥", "❤️‍🩹", "🫀", "🫶", "💌", "💋"];
  try {
    const _0x522b6b = await _0x2a6e38.sendMessage(_0x57d6e5, {
      text: _0x5e2ff6[0]
    }, {
      quoted: _0x4ca1cd
    });
    for (let _0x5db644 = 1; _0x5db644 < _0x5e2ff6.length; _0x5db644++) {
      await new Promise(_0x16782d => setTimeout(_0x16782d, 1500));
      await _0x2a6e38.sendMessage(_0x57d6e5, {
        text: _0x5e2ff6[_0x5db644],
        edit: _0x522b6b.key
      }).catch(() => {});
    }
    await new Promise(_0x529624 => setTimeout(_0x529624, 1500));
    await _0x2a6e38.sendMessage(_0x57d6e5, {
      text: "❤️‍🔥❤️‍🔥",
      edit: _0x522b6b.key
    }).catch(() => {});
  } catch (_0x573122) {
    console.error("[SLOWHEART_CMD]", _0x573122.message);
  }
};