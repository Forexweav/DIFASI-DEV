'use strict';

module.exports = async _0x6a91a4 => {
  const {
    sock: _0x3c1665,
    jid: _0x2b5e4a,
    msg: _0x224164,
    sender: _0x4113dc,
    quoted: _0x45ff89,
    reply: _0x4217dc
  } = _0x6a91a4;
  let _0x55c608 = _0x4113dc;
  const _0x44e394 = _0x224164.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
  if (_0x44e394.length > 0) {
    _0x55c608 = _0x44e394[0];
  } else if (_0x45ff89?.sender) {
    _0x55c608 = _0x45ff89.sender;
  }
  try {
    let _0x4e4111;
    try {
      _0x4e4111 = await _0x3c1665.profilePictureUrl(_0x55c608, "image");
    } catch {
      _0x4e4111 = "https://i.imgur.com/2wzGhpF.jpeg";
    }
    const _0x45d781 = Math.floor(Math.random() * 16) + 83;
    const _0x4c182d = Math.floor(_0x45d781 / 100 * 10);
    const _0x3483c1 = 10 - _0x4c182d;
    const _0x4ca766 = "🌈".repeat(_0x4c182d) + "⬛".repeat(_0x3483c1);
    const _0x5251eb = _0x55c608.split("@")[0];
    const _0x5e8269 = "🏳️‍🌈 *GAY METER* 🏳️‍🌈\n\n" + ("👤 *User:* @" + _0x5251eb + "\n") + ("📊 *Result:* *" + _0x45d781 + "%* Gay 🦄\n\n") + ("[ " + _0x4ca766 + " ]\n\n") + "🧐 _Bruh? Why are you Gay?_";
    await _0x3c1665.sendMessage(_0x2b5e4a, {
      image: {
        url: _0x4e4111
      },
      caption: _0x5e8269,
      mentions: [_0x55c608]
    }, {
      quoted: _0x224164
    });
  } catch (_0x31defe) {
    console.error("[GAYMETER_CMD]", _0x31defe.message);
    return _0x4217dc("❌ Failed to run the gay meter. Try again later.");
  }
};