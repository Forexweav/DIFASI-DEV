const isGroupJid = _0x19ae1c => typeof _0x19ae1c === "string" && _0x19ae1c.endsWith("@g.us");
const isPhoneNumber = _0x4f1745 => /^\+?\d{7,15}$/.test(_0x4f1745);
module.exports = async _0x3c5e5b => {
  const {
    sock: _0x4ced4d,
    jid: _0x54f002,
    msg: _0x46126f,
    sender: _0x4a4153,
    quoted: _0x30a5d8,
    isSudo: _0xafa4f1,
    args: _0x27c839,
    command: _0x4e29fa
  } = _0x3c5e5b;
  if (!_0xafa4f1) {
    return _0x4ced4d.sendMessage(_0x54f002, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x46126f
    });
  }
  try {
    let _0x3e9d06 = _0x54f002;
    let _0xbbc623 = _0x27c839.join(" ").trim();
    if (!_0xbbc623) {
      return _0x4ced4d.sendMessage(_0x54f002, {
        text: "❌ Usage: `." + _0x4e29fa + " <text>` or `." + _0x4e29fa + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x46126f
      });
    }
    const _0x247b0d = _0x27c839[0];
    if (isGroupJid(_0x247b0d) || isPhoneNumber(_0x247b0d)) {
      if (isGroupJid(_0x247b0d)) {
        _0x3e9d06 = _0x247b0d;
      } else {
        const _0x3dd7ce = _0x247b0d.replace(/[^0-9]/g, "");
        _0x3e9d06 = _0x3dd7ce + "@s.whatsapp.net";
      }
      _0xbbc623 = _0x27c839.slice(1).join(" ").trim();
      if (!_0xbbc623) {
        return _0x4ced4d.sendMessage(_0x54f002, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x46126f
        });
      }
    }
    await _0x4ced4d.sendMessage(_0x3e9d06, {
      text: _0xbbc623,
      viewOnceV2Extension: true
    });
    const _0x56a82a = _0x4e29fa.toLowerCase().endsWith("2");
    if (!_0x56a82a) {
      try {
        await _0x4ced4d.sendMessage(_0x54f002, {
          delete: _0x46126f.key
        });
      } catch (_0x4d04bd) {
        console.error("[VOT DELETE ERROR]", _0x4d04bd.message);
      }
    } else {
      try {
        await _0x4ced4d.sendMessage(_0x54f002, {
          react: {
            text: "✅",
            key: _0x46126f.key
          }
        });
      } catch (_0x1b95e2) {}
    }
  } catch (_0x1d9be6) {
    console.error("[VOT ERROR]", _0x1d9be6);
    await _0x4ced4d.sendMessage(_0x54f002, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0x1d9be6.message
    }, {
      quoted: _0x46126f
    });
  }
};