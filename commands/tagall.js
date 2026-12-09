const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0xb3bca3 => {
  const {
    sock: _0x4c849d,
    msg: _0x38afd8,
    jid: _0x20043b,
    fromGroup: _0x1ff19e,
    sender: _0x4d5a9e,
    senderNum: _0xc40a6f,
    args: _0x378e74,
    quoted: _0x269913,
    isSudo: _0xde3543
  } = _0xb3bca3;
  if (!_0x1ff19e) {
    return async function () {
      await _0x4c849d.sendMessage(_0x20043b, {
        text: "❌ This command can only be used in groups!"
      }, {
        quoted: _0x38afd8
      });
    }();
  }
  try {
    const _0x58dbda = await _0x4c849d.groupMetadata(_0x20043b);
    const _0xf34ea7 = _0x58dbda.participants;
    const _0x107451 = _0xf34ea7.map(_0x32cfff => _0x32cfff.id);
    let _0x2c830b = null;
    const _0x25fba9 = _0x378e74.join(" ").trim();
    if (_0x25fba9) {
      _0x2c830b = _0x25fba9;
    } else if (_0x269913?.message) {
      const _0x435903 = _0x269913.message;
      const _0x519fa5 = _0x435903.conversation || _0x435903.extendedTextMessage?.text || null;
      if (_0x519fa5) {
        _0x2c830b = _0x519fa5;
      } else {
        const _0x3c9620 = _0x435903.imageMessage?.caption || _0x435903.videoMessage?.caption || _0x435903.documentMessage?.caption || null;
        _0x2c830b = _0x3c9620 || null;
      }
    }
    const _0x42241a = _0xf34ea7.map((_0x122d7c, _0xe4cf4) => {
      const _0x29a7fb = _0x122d7c.id.split("@")[0];
      return _0xe4cf4 + 1 + ". 🔹 @" + _0x29a7fb;
    }).join("\n");
    const _0x6be05a = "" + _0xc40a6f + "\n┃ 🧑‍💻 *Tagged By:* @┃ 💬 *MESSAGE:* " + (_0x2c830b || "No Message Provided") + "\n" + _0x42241a + "\n╰───────────────━⊷";
    await _0x4c849d.sendMessage(_0x20043b, {
      text: _0x6be05a,
      mentions: _0x107451
    }, {
      quoted: _0x38afd8
    });
  } catch (_0x421772) {
    await _0x4c849d.sendMessage(_0x20043b, {
      text: "❌ Failed to tag all: " + _0x421772.message
    }, {
      quoted: _0x38afd8
    });
  }
};