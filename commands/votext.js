const isGroupJid = _0x25d4e9 => typeof _0x25d4e9 === "string" && _0x25d4e9.endsWith("@g.us");
const isPhoneNumber = _0x3f08a5 => /^\+?\d{7,15}$/.test(_0x3f08a5);
module.exports = async _0x4a90e5 => {
  const {
    sock: _0x4694bc,
    jid: _0x1b0ba3,
    msg: _0x247c38,
    sender: _0x3ed606,
    quoted: _0x2d6403,
    isSudo: _0x3ef29d,
    args: _0x32fac1,
    command: _0x3ebe16
  } = _0x4a90e5;
  if (!_0x3ef29d) {
    return _0x4694bc.sendMessage(_0x1b0ba3, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x247c38
    });
  }
  try {
    let _0x39eb51 = _0x1b0ba3;
    let _0x3c6075 = _0x32fac1.join(" ").trim();
    if (!_0x3c6075) {
      return _0x4694bc.sendMessage(_0x1b0ba3, {
        text: "❌ Usage: `." + _0x3ebe16 + " <text>` or `." + _0x3ebe16 + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x247c38
      });
    }
    const _0x445e81 = _0x32fac1[0];
    if (isGroupJid(_0x445e81) || isPhoneNumber(_0x445e81)) {
      if (isGroupJid(_0x445e81)) {
        _0x39eb51 = _0x445e81;
      } else {
        const _0x3a4a76 = _0x445e81.replace(/[^0-9]/g, "");
        _0x39eb51 = _0x3a4a76 + "@s.whatsapp.net";
      }
      _0x3c6075 = _0x32fac1.slice(1).join(" ").trim();
      if (!_0x3c6075) {
        return _0x4694bc.sendMessage(_0x1b0ba3, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x247c38
        });
      }
    }
    await _0x4694bc.sendMessage(_0x39eb51, {
      text: _0x3c6075,
      viewOnceV2Extension: true
    });
    const _0x209a4c = _0x3ebe16.toLowerCase().endsWith("2");
    if (!_0x209a4c) {
      try {
        await _0x4694bc.sendMessage(_0x1b0ba3, {
          delete: _0x247c38.key
        });
      } catch (_0x37786c) {
        console.error("[VOT DELETE ERROR]", _0x37786c.message);
      }
    } else {
      try {
        await _0x4694bc.sendMessage(_0x1b0ba3, {
          react: {
            text: "✅",
            key: _0x247c38.key
          }
        });
      } catch (_0x3c260e) {}
    }
  } catch (_0x1d3856) {
    console.error("[VOT ERROR]", _0x1d3856);
    await _0x4694bc.sendMessage(_0x1b0ba3, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0x1d3856.message
    }, {
      quoted: _0x247c38
    });
  }
};