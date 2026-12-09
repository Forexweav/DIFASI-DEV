const {
  jidNormalizedUser,
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x106df8 => {
  const {
    sock: _0x4fd8b2,
    jid: _0x56ed3c,
    msg: _0x49d1da,
    sender: _0x68943a,
    quoted: _0x5ef342,
    isSudo: _0x4e8ea2,
    args: _0x24d44f,
    fromGroup: _0x4aa03e
  } = _0x106df8;
  if (!_0x4e8ea2) {
    return _0x4fd8b2.sendMessage(_0x56ed3c, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x49d1da
    });
  }
  if (_0x4aa03e) {
    return _0x4fd8b2.sendMessage(_0x56ed3c, {
      text: "❌ Use this command in bot DM only 🙏"
    }, {
      quoted: _0x49d1da
    });
  }
  try {
    let _0x49e40f = _0x24d44f.join(" ").trim();
    let _0x2234ee = null;
    const _0x392f45 = _0x49e40f.match(/\d+@g\.us/);
    if (_0x392f45) {
      _0x2234ee = _0x392f45[0];
      _0x49e40f = _0x49e40f.replace(_0x2234ee, "").trim();
    }
    const _0x115cf4 = _0x49e40f.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0x115cf4) {
      try {
        const _0x3d5e4a = _0x115cf4[1];
        _0x2234ee = await _0x4fd8b2.groupAcceptInvite(_0x3d5e4a);
        _0x49e40f = _0x49e40f.replace(_0x115cf4[0], "").trim();
      } catch (_0x9dd86b) {
        return _0x4fd8b2.sendMessage(_0x56ed3c, {
          text: "❌ Invalid or expired group link!"
        }, {
          quoted: _0x49d1da
        });
      }
    }
    if (!_0x2234ee) {
      return _0x4fd8b2.sendMessage(_0x56ed3c, {
        text: "❌ Provide a group link or group JID!\n\n*Usage:*\n`.vangtag [group link/jid] [message]`\n\n*Examples:*\n`.vangtag https://chat.whatsapp.com/xxxxx Hello everyone!`\n`.vangtag 123456@g.us Check this out`\n\n*With numbers:*\n`.vangtag [link] +256700000000 +254110442027 Special mention!`\n\n*Reply to media:*\nReply to an image/video/sticker and use `.vangtag [link]` to send it to the group"
      }, {
        quoted: _0x49d1da
      });
    }
    const _0xd0ff2f = /\+?\d[\d\s]{7,18}\d/g;
    const _0x3d6ec2 = _0x49e40f.match(_0xd0ff2f) || [];
    let _0x197603 = _0x49e40f;
    let _0x352fd2 = [];
    for (let _0xfe9bcf of _0x3d6ec2) {
      const _0x552b1e = _0xfe9bcf.replace(/\D/g, "");
      if (_0x552b1e.length < 9 || _0x552b1e.length > 15) {
        continue;
      }
      _0x352fd2.push(_0x552b1e);
      _0x197603 = _0x197603.replace(_0xfe9bcf, "@" + _0x552b1e);
    }
    _0x352fd2 = [...new Set(_0x352fd2)];
    const _0x475ae0 = _0x352fd2.map(_0x6bd7e5 => jidNormalizedUser(_0x6bd7e5 + "@s.whatsapp.net"));
    const _0x34d915 = await _0x4fd8b2.groupMetadata(_0x2234ee);
    const _0x1c8356 = _0x34d915.participants.map(_0x560abc => _0x560abc.id);
    const _0x2ecd66 = [..._0x1c8356, ..._0x475ae0];
    if (_0x5ef342?.message) {
      const _0x276980 = _0x5ef342.message;
      const _0x4cd856 = {
        stickerMessage: "sticker",
        imageMessage: "image",
        videoMessage: "video",
        audioMessage: "audio",
        documentMessage: "document"
      };
      const _0x262850 = Object.keys(_0x276980)[0];
      const _0xb81e5f = _0x4cd856[_0x262850];
      if (_0xb81e5f && _0x276980[_0x262850]) {
        const _0x4464f1 = _0x276980[_0x262850];
        try {
          const _0x1478df = await downloadContentFromMessage(_0x4464f1, _0xb81e5f === "sticker" ? "sticker" : _0xb81e5f);
          const _0x1a2e26 = [];
          for await (const _0x5af449 of _0x1478df) {
            _0x1a2e26.push(_0x5af449);
          }
          const _0x3defef = Buffer.concat(_0x1a2e26);
          await _0x4fd8b2.sendMessage(_0x2234ee, {
            [_0xb81e5f]: _0x3defef,
            caption: _0x4464f1.caption || "",
            mentions: _0x2ecd66
          });
          if (_0x197603) {
            await _0x4fd8b2.sendMessage(_0x2234ee, {
              text: _0x197603,
              mentions: _0x2ecd66
            });
          }
          await _0x4fd8b2.sendMessage(_0x56ed3c, {
            text: "✅ Media + text sent to group!\n👥 Tagged: " + _0x1c8356.length + " group members" + (_0x352fd2.length > 0 ? " + " + _0x352fd2.length + " numbers" : "")
          }, {
            quoted: _0x49d1da
          });
          return;
        } catch (_0x3c70ba) {
          return _0x4fd8b2.sendMessage(_0x56ed3c, {
            text: "❌ Failed to download media: " + _0x3c70ba.message
          }, {
            quoted: _0x49d1da
          });
        }
      }
    }
    await _0x4fd8b2.sendMessage(_0x2234ee, {
      text: _0x197603 || "‎",
      mentions: _0x2ecd66
    });
    await _0x4fd8b2.sendMessage(_0x56ed3c, {
      text: "✅ Vangtag sent!\n👥 Tagged: " + _0x1c8356.length + " group members" + (_0x352fd2.length > 0 ? "\n📞 Special mentions: " + _0x352fd2.length + " number(s)" : "")
    }, {
      quoted: _0x49d1da
    });
  } catch (_0x36cfcb) {
    console.error("[VANGTAG ERROR]", _0x36cfcb);
    await _0x4fd8b2.sendMessage(_0x56ed3c, {
      text: "❌ Failed to send megatag!\n\n*Error:* " + _0x36cfcb.message
    }, {
      quoted: _0x49d1da
    });
  }
};