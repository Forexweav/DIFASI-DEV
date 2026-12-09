const {
  getStoredMessages
} = require("../lib/messageStore");
module.exports = async _0x3681b4 => {
  const {
    sock: _0xcabe83,
    msg: _0x220cab,
    jid: _0x18942c,
    fromGroup: _0x4b3272,
    senderNum: _0x17b133
  } = _0x3681b4;
  if (!_0x4b3272) {
    return _0xcabe83.sendMessage(_0x18942c, {
      text: "❌ This command can only be used in groups!"
    }, {
      quoted: _0x220cab
    });
  }
  try {
    const _0x125585 = await _0xcabe83.groupMetadata(_0x18942c);
    const _0x24a672 = _0x125585.participants;
    const _0x2204fc = getStoredMessages(_0x18942c);
    const _0x5888a4 = new Map();
    for (const _0x65799a of _0x2204fc) {
      const _0x3ad9eb = _0x65799a.sender;
      if (!_0x3ad9eb) {
        continue;
      }
      _0x5888a4.set(_0x3ad9eb, (_0x5888a4.get(_0x3ad9eb) || 0) + 1);
    }
    const _0x287be8 = _0x24a672.map(_0xc1e902 => {
      const _0xc9d4d4 = _0xc1e902.id.split("@")[0];
      const _0x47d3b0 = _0x5888a4.get(_0xc1e902.id) || 0;
      return {
        jid: _0xc1e902.id,
        num: _0xc9d4d4,
        count: _0x47d3b0
      };
    });
    _0x287be8.sort((_0x171c01, _0x163ae0) => _0x163ae0.count - _0x171c01.count);
    const _0x123606 = _0x287be8.map((_0x337700, _0x307884) => _0x307884 + 1 + ". 🔹 @" + _0x337700.num + " — " + _0x337700.count + " msg" + (_0x337700.count !== 1 ? "s" : "")).join("\n");
    const _0x3c343c = _0x2204fc.length;
    const _0x5033f0 = _0x287be8.filter(_0x669d71 => _0x669d71.count > 0).length;
    const _0x441d82 = Math.max(..._0x287be8.map(_0xa1dc76 => _0xa1dc76.num.length));
    const _0x25fb76 = "" + ("┃ 👥 *Members:* " + _0x24a672.length + "\n") + ("┃ 💬 *Total messages:* " + _0x3c343c + "\n") + ("┃ 🗣️  *Active users:* " + _0x5033f0 + "\n") + "┃ 📅 *Period:* Last 6 hours\n" + _0x123606 + "\n╰───────────────━⊷";
    await _0xcabe83.sendMessage(_0x18942c, {
      text: _0x25fb76,
      mentions: _0x287be8.map(_0xd7a423 => _0xd7a423.jid)
    }, {
      quoted: _0x220cab
    });
  } catch (_0x27d3ca) {
    await _0xcabe83.sendMessage(_0x18942c, {
      text: "❌ Failed to fetch activity: " + _0x27d3ca.message
    }, {
      quoted: _0x220cab
    });
  }
};