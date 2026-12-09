module.exports = async _0xab6e52 => {
  const {
    sock: _0x2e438c,
    jid: _0x230c7c,
    msg: _0x27b812,
    quoted: _0x3e850d,
    isSudo: _0x1d2e91,
    args: _0x5b3aa5
  } = _0xab6e52;
  if (!_0x1d2e91) {
    return _0x2e438c.sendMessage(_0x230c7c, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x27b812
    });
  }
  try {
    let _0x28911b = _0x5b3aa5.join(" ").trim();
    let _0x393d72 = 3;
    let _0x1b135b = null;
    let _0xaa5d3b = null;
    if (_0x3e850d && _0x3e850d.message) {
      const _0x4f22fa = _0x3e850d.message;
      const _0x43b9dc = ["imageMessage", "videoMessage", "audioMessage", "stickerMessage", "documentMessage"];
      const _0x11f395 = Object.keys(_0x4f22fa)[0];
      if (_0x43b9dc.includes(_0x11f395)) {
        return _0x2e438c.sendMessage(_0x230c7c, {
          text: "❌ Media and stickers are not allowed!\nOnly text messages can be spammed."
        }, {
          quoted: _0x27b812
        });
      }
      _0xaa5d3b = _0x4f22fa.conversation || _0x4f22fa.extendedTextMessage && _0x4f22fa.extendedTextMessage.text || _0x4f22fa.text || null;
      if (!_0xaa5d3b) {
        return _0x2e438c.sendMessage(_0x230c7c, {
          text: "❌ Quoted message has no text content!"
        }, {
          quoted: _0x27b812
        });
      }
      if (_0x5b3aa5.length > 0) {
        const _0x26fa48 = _0x5b3aa5[0];
        const _0x2a296 = parseInt(_0x26fa48);
        if (!isNaN(_0x2a296) && _0x2a296 > 0 && _0x2a296 <= 100) {
          _0x393d72 = _0x2a296;
          _0x5b3aa5.shift();
          _0x28911b = _0x5b3aa5.join(" ").trim();
        }
      }
    } else if (_0x5b3aa5.length > 0) {
      const _0x3c886c = _0x5b3aa5[0];
      const _0x486a50 = parseInt(_0x3c886c);
      if (!isNaN(_0x486a50) && _0x486a50 > 0 && _0x486a50 <= 100) {
        _0x393d72 = _0x486a50;
        _0x5b3aa5.shift();
        _0x28911b = _0x5b3aa5.join(" ").trim();
      }
    }
    const _0xf19e03 = _0x28911b.match(/\d+@g\.us/);
    if (_0xf19e03) {
      _0x1b135b = _0xf19e03[0];
      _0x28911b = _0x28911b.replace(_0x1b135b, "").trim();
    }
    const _0xcc6d20 = _0x28911b.match(/chat\.whatsapp\.com\/([\w\d]+)/);
    if (_0xcc6d20) {
      try {
        const _0x3791f9 = _0xcc6d20[1];
        _0x1b135b = await _0x2e438c.groupAcceptInvite(_0x3791f9);
        _0x28911b = _0x28911b.replace(_0xcc6d20[0], "").trim();
      } catch (_0x8cbd21) {
        return _0x2e438c.sendMessage(_0x230c7c, {
          text: "❌ Invalid or expired group link!"
        }, {
          quoted: _0x27b812
        });
      }
    }
    if (!_0x1b135b) {
      return _0x2e438c.sendMessage(_0x230c7c, {
        text: "❌ Provide a group link or group JID!\n\n*Usage:*\n`.vangsend <number> <link> <message>`\n`.vangsend <link> <message>` (sends 3 times)\n`.vangsend <link>` (default 3 times)\n\n*Or reply to a text message:*\n`[Reply] .vangsend <number> <link>`\n`[Reply] .vangsend <link>`\n\n*Examples:*\n`.vangsend 5 https://chat.whatsapp.com/xxxxx Hello!`\n`.vangsend https://chat.whatsapp.com/xxxxx Test`\n`[Reply] .vangsend 10 https://chat.whatsapp.com/xxxxx`\n\n*Limits:*\n• Max 100 messages\n• Text only (no media/stickers)"
      }, {
        quoted: _0x27b812
      });
    }
    if (!_0xaa5d3b) {
      if (_0x28911b.length > 0) {
        _0xaa5d3b = _0x28911b;
      } else {
        _0xaa5d3b = "🗿 DIFASI BOT check";
      }
    }
    if (_0x393d72 > 100) {
      return _0x2e438c.sendMessage(_0x230c7c, {
        text: "❌ Maximum 100 messages allowed!"
      }, {
        quoted: _0x27b812
      });
    }
    if (_0x393d72 < 1) {
      return _0x2e438c.sendMessage(_0x230c7c, {
        text: "❌ Count must be at least 1!"
      }, {
        quoted: _0x27b812
      });
    }
    await _0x2e438c.sendMessage(_0x230c7c, {
      text: "⏳ Sending " + _0x393d72 + " message(s)...\n📝 Text: \"" + _0xaa5d3b.substring(0, 50) + (_0xaa5d3b.length > 50 ? "..." : "") + "\""
    }, {
      quoted: _0x27b812
    });
    let _0x403557 = 0;
    let _0x1aa92b = 0;
    for (let _0x3852cd = 0; _0x3852cd < _0x393d72; _0x3852cd++) {
      try {
        await _0x2e438c.sendMessage(_0x1b135b, {
          text: _0xaa5d3b
        });
        _0x403557++;
        await new Promise(_0x58da64 => setTimeout(_0x58da64, 500));
      } catch (_0x310a62) {
        console.error("[VANGSEND] Failed on message " + (_0x3852cd + 1) + ":", _0x310a62.message);
        _0x1aa92b++;
        if (_0x1aa92b >= 5) {
          await _0x2e438c.sendMessage(_0x230c7c, {
            text: "⚠️ Stopped after failures!\n✅ Sent: " + _0x403557 + "\n❌ Failed: " + _0x1aa92b
          }, {
            quoted: _0x27b812
          });
          return;
        }
      }
    }
    await _0x2e438c.sendMessage(_0x230c7c, {
      text: "✅ Spam complete!\n📊 Sent: " + _0x403557 + "/" + _0x393d72 + (_0x1aa92b > 0 ? "\n❌ Failed: " + _0x1aa92b : "")
    }, {
      quoted: _0x27b812
    });
  } catch (_0x562587) {
    console.error("[VANGSEND ERROR]", _0x562587);
    await _0x2e438c.sendMessage(_0x230c7c, {
      text: "❌ Failed to send messages!\n\nError: " + _0x562587.message
    }, {
      quoted: _0x27b812
    });
  }
};