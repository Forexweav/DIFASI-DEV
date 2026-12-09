const {
  getStoredMessages
} = require("../lib/messageStore");
module.exports = async _0x5798a8 => {
  const {
    sock: _0x488657,
    msg: _0x213c4c,
    jid: _0x2f7a16,
    fromGroup: _0x361885,
    senderNum: _0x4d1dc6
  } = _0x5798a8;
  if (!_0x361885) {
    return _0x488657.sendMessage(_0x2f7a16, {
      text: "❌ This command can only be used in groups!"
    }, {
      quoted: _0x213c4c
    });
  }
  try {
    const _0x67844e = await _0x488657.groupMetadata(_0x2f7a16);
    const _0x1b6f9f = _0x67844e.participants;
    const _0x117dde = getStoredMessages(_0x2f7a16);
    const _0x5d7d28 = new Map();
    for (const _0x4fb120 of _0x117dde) {
      const _0x6a4169 = _0x4fb120.sender;
      if (!_0x6a4169) {
        continue;
      }
      _0x5d7d28.set(_0x6a4169, (_0x5d7d28.get(_0x6a4169) || 0) + 1);
    }
    const _0x5aae19 = _0x1b6f9f.filter(_0x46844c => !_0x5d7d28.has(_0x46844c.id) || _0x5d7d28.get(_0x46844c.id) === 0).map((_0x1f34f1, _0x567825) => {
      const _0x1dd91e = _0x1f34f1.id.split("@")[0];
      return _0x567825 + 1 + ". 🔹 @" + _0x1dd91e;
    });
    const _0x4ec4f3 = _0x5aae19.length > 0 ? _0x5aae19.join("\n") : "✅ *Everyone is active!* 🥳";
    const _0x2b72a0 = "" + ("┃ 👥 *Total members:* " + _0x1b6f9f.length + "\n") + ("┃ 💤 *Inactive (0 msg):* " + _0x5aae19.length + "\n") + "┃ 📅 *Period:* Last 6 hours\n" + _0x4ec4f3 + "\n╰───────────────━⊷";
    await _0x488657.sendMessage(_0x2f7a16, {
      text: _0x2b72a0,
      mentions: _0x5aae19.length > 0 ? _0x5aae19.map(_0x1a8434 => {
        const _0x24ecd3 = _0x1a8434.split("@")[1]?.split(" ")[0];
      }) : []
    }, {
      quoted: _0x213c4c
    });
  } catch (_0x1e6737) {
    await _0x488657.sendMessage(_0x2f7a16, {
      text: "❌ Failed to fetch inactive members: " + _0x1e6737.message
    }, {
      quoted: _0x213c4c
    });
  }
};