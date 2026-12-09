'use strict';

module.exports = async _0x227997 => {
  const {
    sock: _0x1005e3,
    msg: _0x22929a,
    jid: _0x252809,
    fromGroup: _0xaa115c,
    reply: _0x17071d
  } = _0x227997;
  if (!_0xaa115c && !_0x252809.endsWith("@g.us")) {
    return _0x17071d("❌ This command can only be used in groups");
  }
  try {
    const _0x29e1e2 = await _0x1005e3.profilePictureUrl(_0x252809, "image");
    if (!_0x29e1e2) {
      return _0x17071d("❌ This group does not have a profile picture set.");
    }
    await _0x1005e3.sendMessage(_0x252809, {
      image: {
        url: _0x29e1e2
      },
      caption: "🖼️ *Group Icon*"
    }, {
      quoted: _0x22929a
    });
  } catch (_0x169d0f) {
    console.error("[GROUPPP]", _0x169d0f.message);
    return _0x17071d("❌ Failed to fetch group icon. It may not exist or the bot needs admin rights.");
  }
};