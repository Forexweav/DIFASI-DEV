const isGroupJid = _0x1736f8 => typeof _0x1736f8 === "string" && _0x1736f8.endsWith("@g.us");
const isPhoneNumber = _0x4b1fdf => /^\+?\d{7,15}$/.test(_0x4b1fdf);
module.exports = async _0x1beabf => {
  const {
    sock: _0x233ef5,
    jid: _0x46b697,
    msg: _0x51c9dc,
    sender: _0x170b7d,
    quoted: _0x32ed62,
    isSudo: _0xe51ff1,
    args: _0x59b94b,
    command: _0x59051a
  } = _0x1beabf;
  if (!_0xe51ff1) {
    return _0x233ef5.sendMessage(_0x46b697, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x51c9dc
    });
  }
  try {
    let _0x5594de = _0x46b697;
    let _0x359cae = _0x59b94b.join(" ").trim();
    if (!_0x359cae) {
      return _0x233ef5.sendMessage(_0x46b697, {
        text: "❌ Usage: `." + _0x59051a + " <text>` or `." + _0x59051a + " <group_jid_or_phone> <text>`"
      }, {
        quoted: _0x51c9dc
      });
    }
    const _0x143bbf = _0x59b94b[0];
    if (isGroupJid(_0x143bbf) || isPhoneNumber(_0x143bbf)) {
      if (isGroupJid(_0x143bbf)) {
        _0x5594de = _0x143bbf;
      } else {
        const _0x24d472 = _0x143bbf.replace(/[^0-9]/g, "");
        _0x5594de = _0x24d472 + "@s.whatsapp.net";
      }
      _0x359cae = _0x59b94b.slice(1).join(" ").trim();
      if (!_0x359cae) {
        return _0x233ef5.sendMessage(_0x46b697, {
          text: "❌ Please provide the text to send after the target JID/number."
        }, {
          quoted: _0x51c9dc
        });
      }
    }
    await _0x233ef5.sendMessage(_0x5594de, {
      text: _0x359cae,
      viewOnceV2Extension: true
    });
    const _0x18fb56 = _0x59051a.toLowerCase().endsWith("2");
    if (!_0x18fb56) {
      try {
        await _0x233ef5.sendMessage(_0x46b697, {
          delete: _0x51c9dc.key
        });
      } catch (_0x57fe96) {
        console.error("[VOT DELETE ERROR]", _0x57fe96.message);
      }
    } else {
      try {
        await _0x233ef5.sendMessage(_0x46b697, {
          react: {
            text: "✅",
            key: _0x51c9dc.key
          }
        });
      } catch (_0x5b22b2) {}
    }
  } catch (_0x24f029) {
    console.error("[VOT ERROR]", _0x24f029);
    await _0x233ef5.sendMessage(_0x46b697, {
      text: "❌ Failed to send view-once text!\n\n*Error:* " + _0x24f029.message
    }, {
      quoted: _0x51c9dc
    });
  }
};