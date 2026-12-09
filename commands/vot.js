const isGroupJid = _0x3ad847 => typeof _0x3ad847 === "string" && _0x3ad847.endsWith("@g.us");
const isPhoneNumber = _0x185489 => /^\+?\d{7,15}$/.test(_0x185489);
module.exports = async _0x3636dc => {
  const {
    sock: _0x52f71e,
    jid: _0x4736a7,
    msg: _0x25831,
    sender: _0x31375f,
    quoted: _0x14db8e,
    isSudo: _0x3133a0,
    args: _0x350b6a,
    command: _0x1a0fcb
  } = _0x3636dc;
  if (!_0x3133a0) {
    return _0x52f71e.sendMessage(_0x4736a7, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x25831
    });
  }
  try {
    let _0x53b952 = _0x4736a7;
    let _0x1e544f = _0x350b6a.join(" ").trim();
    if (!_0x1e544f) {
      return _0x52f71e.sendMessage(_0x4736a7, {
        text: "❌ Usage: `." + _0x1a0fcb + " <text>` or `." + _0x1a0fcb + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x25831
      });
    }
    const _0x1cc1ae = _0x350b6a[0];
    if (isGroupJid(_0x1cc1ae) || isPhoneNumber(_0x1cc1ae)) {
      if (isGroupJid(_0x1cc1ae)) {
        _0x53b952 = _0x1cc1ae;
      } else {
        const _0x471b87 = _0x1cc1ae.replace(/[^0-9]/g, "");
        _0x53b952 = _0x471b87 + "@s.whatsapp.net";
      }
      _0x1e544f = _0x350b6a.slice(1).join(" ").trim();
      if (!_0x1e544f) {
        return _0x52f71e.sendMessage(_0x4736a7, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x25831
        });
      }
    }
    await _0x52f71e.sendMessage(_0x53b952, {
      text: _0x1e544f,
      viewOnceV2Extension: true
    });
    const _0x24e986 = _0x1a0fcb.toLowerCase().endsWith("2");
    if (!_0x24e986) {
      try {
        await _0x52f71e.sendMessage(_0x4736a7, {
          delete: _0x25831.key
        });
      } catch (_0x175d5c) {
        console.error("[VOT DELETE ERROR]", _0x175d5c.message);
      }
    } else {
      try {
        await _0x52f71e.sendMessage(_0x4736a7, {
          react: {
            text: "✅",
            key: _0x25831.key
          }
        });
      } catch (_0x1a8f9d) {}
    }
  } catch (_0x26f870) {
    console.error("[VOT ERROR]", _0x26f870);
    await _0x52f71e.sendMessage(_0x4736a7, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0x26f870.message
    }, {
      quoted: _0x25831
    });
  }
};