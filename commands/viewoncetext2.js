const isGroupJid = _0x2548c8 => typeof _0x2548c8 === "string" && _0x2548c8.endsWith("@g.us");
const isPhoneNumber = _0x4cae33 => /^\+?\d{7,15}$/.test(_0x4cae33);
module.exports = async _0x3ecfef => {
  const {
    sock: _0x2414f1,
    jid: _0x3290b6,
    msg: _0x3b3529,
    sender: _0x1b1bd4,
    quoted: _0x2ab0ea,
    isSudo: _0xceeab6,
    args: _0x2a42fd,
    command: _0xae81e
  } = _0x3ecfef;
  if (!_0xceeab6) {
    return _0x2414f1.sendMessage(_0x3290b6, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x3b3529
    });
  }
  try {
    let _0x416b11 = _0x3290b6;
    let _0x8468d = _0x2a42fd.join(" ").trim();
    if (!_0x8468d) {
      return _0x2414f1.sendMessage(_0x3290b6, {
        text: "❌ Usage: `." + _0xae81e + " <text>` or `." + _0xae81e + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x3b3529
      });
    }
    const _0x2ba5c5 = _0x2a42fd[0];
    if (isGroupJid(_0x2ba5c5) || isPhoneNumber(_0x2ba5c5)) {
      if (isGroupJid(_0x2ba5c5)) {
        _0x416b11 = _0x2ba5c5;
      } else {
        const _0x4549b7 = _0x2ba5c5.replace(/[^0-9]/g, "");
        _0x416b11 = _0x4549b7 + "@s.whatsapp.net";
      }
      _0x8468d = _0x2a42fd.slice(1).join(" ").trim();
      if (!_0x8468d) {
        return _0x2414f1.sendMessage(_0x3290b6, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x3b3529
        });
      }
    }
    await _0x2414f1.sendMessage(_0x416b11, {
      text: _0x8468d,
      viewOnceV2Extension: true
    });
    const _0x43fd2d = _0xae81e.toLowerCase().endsWith("2");
    if (!_0x43fd2d) {
      try {
        await _0x2414f1.sendMessage(_0x3290b6, {
          delete: _0x3b3529.key
        });
      } catch (_0x48c8f3) {
        console.error("[VOT DELETE ERROR]", _0x48c8f3.message);
      }
    } else {
      try {
        await _0x2414f1.sendMessage(_0x3290b6, {
          react: {
            text: "✅",
            key: _0x3b3529.key
          }
        });
      } catch (_0x4dc5e2) {}
    }
  } catch (_0x188de9) {
    console.error("[VOT ERROR]", _0x188de9);
    await _0x2414f1.sendMessage(_0x3290b6, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0x188de9.message
    }, {
      quoted: _0x3b3529
    });
  }
};