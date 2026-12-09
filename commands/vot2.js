const isGroupJid = _0x575a71 => typeof _0x575a71 === "string" && _0x575a71.endsWith("@g.us");
const isPhoneNumber = _0x5b0009 => /^\+?\d{7,15}$/.test(_0x5b0009);
module.exports = async _0x37434c => {
  const {
    sock: _0x263ebe,
    jid: _0x483c16,
    msg: _0x440f3a,
    sender: _0x1b192a,
    quoted: _0x56011d,
    isSudo: _0x2a5e36,
    args: _0x18eda3,
    command: _0x35f48b
  } = _0x37434c;
  if (!_0x2a5e36) {
    return _0x263ebe.sendMessage(_0x483c16, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x440f3a
    });
  }
  try {
    let _0x5c3acc = _0x483c16;
    let _0x597817 = _0x18eda3.join(" ").trim();
    if (!_0x597817) {
      return _0x263ebe.sendMessage(_0x483c16, {
        text: "❌ Usage: `." + _0x35f48b + " <text>` or `." + _0x35f48b + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x440f3a
      });
    }
    const _0x22d5aa = _0x18eda3[0];
    if (isGroupJid(_0x22d5aa) || isPhoneNumber(_0x22d5aa)) {
      if (isGroupJid(_0x22d5aa)) {
        _0x5c3acc = _0x22d5aa;
      } else {
        const _0x5e63e2 = _0x22d5aa.replace(/[^0-9]/g, "");
        _0x5c3acc = _0x5e63e2 + "@s.whatsapp.net";
      }
      _0x597817 = _0x18eda3.slice(1).join(" ").trim();
      if (!_0x597817) {
        return _0x263ebe.sendMessage(_0x483c16, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x440f3a
        });
      }
    }
    await _0x263ebe.sendMessage(_0x5c3acc, {
      text: _0x597817,
      viewOnceV2Extension: true
    });
    const _0x22636f = _0x35f48b.toLowerCase().endsWith("2");
    if (!_0x22636f) {
      try {
        await _0x263ebe.sendMessage(_0x483c16, {
          delete: _0x440f3a.key
        });
      } catch (_0x1cc490) {
        console.error("[VOT DELETE ERROR]", _0x1cc490.message);
      }
    } else {
      try {
        await _0x263ebe.sendMessage(_0x483c16, {
          react: {
            text: "✅",
            key: _0x440f3a.key
          }
        });
      } catch (_0x4c4bb3) {}
    }
  } catch (_0xd8b58f) {
    console.error("[VOT ERROR]", _0xd8b58f);
    await _0x263ebe.sendMessage(_0x483c16, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0xd8b58f.message
    }, {
      quoted: _0x440f3a
    });
  }
};