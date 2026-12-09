module.exports = async _0xd11cc => {
  const {
    sock: _0x1ed9c1,
    jid: _0x519a51,
    msg: _0x5fa3bc,
    quoted: _0x4a53fe,
    isSudo: _0x5cbce8,
    args: _0x2a3fa2
  } = _0xd11cc;
  if (!_0x5cbce8) {
    return _0x1ed9c1.sendMessage(_0x519a51, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x5fa3bc
    });
  }
  try {
    let _0x426e7a = _0x2a3fa2.join(" ").trim();
    let _0x2ab9b9 = 3;
    let _0x4bf231 = null;
    let _0x54d805 = null;
    if (_0x4a53fe?.message) {
      const _0x4b02ad = _0x4a53fe.message;
      const _0xfd801b = ["imageMessage", "videoMessage", "audioMessage", "stickerMessage", "documentMessage"];
      const _0x31a78b = Object.keys(_0x4b02ad)[0];
      if (_0xfd801b.includes(_0x31a78b)) {
        return _0x1ed9c1.sendMessage(_0x519a51, {
          text: "❌ Media and stickers are not allowed!\nOnly text messages can be spammed."
        }, {
          quoted: _0x5fa3bc
        });
      }
      _0x54d805 = _0x4b02ad.conversation || _0x4b02ad.extendedTextMessage?.text || _0x4b02ad.text || null;
      if (!_0x54d805) {
        return _0x1ed9c1.sendMessage(_0x519a51, {
          text: "❌ Quoted message has no text content!"
        }, {
          quoted: _0x5fa3bc
        });
      }
      if (_0x2a3fa2.length > 0) {
        const _0x53f62b = parseInt(_0x2a3fa2[0]);
        if (!isNaN(_0x53f62b) && _0x53f62b > 0 && _0x53f62b <= 100) {
          _0x2ab9b9 = _0x53f62b;
          _0x2a3fa2.shift();
          _0x426e7a = _0x2a3fa2.join(" ").trim();
        }
      }
    } else if (_0x2a3fa2.length > 0) {
      const _0x5f3f73 = parseInt(_0x2a3fa2[0]);
      if (!isNaN(_0x5f3f73) && _0x5f3f73 > 0 && _0x5f3f73 <= 100) {
        _0x2ab9b9 = _0x5f3f73;
        _0x2a3fa2.shift();
        _0x426e7a = _0x2a3fa2.join(" ").trim();
      }
    }
    const _0x9e8a29 = _0x426e7a.match(/\d+@g\.us/);
    if (_0x9e8a29) {
      _0x4bf231 = _0x9e8a29[0];
      _0x426e7a = _0x426e7a.replace(_0x4bf231, "").trim();
    }
    if (!_0x4bf231) {
      return _0x1ed9c1.sendMessage(_0x519a51, {
        text: "❌ No valid group JID found!\n\nUse .alljid to get the JID of the group you want to target.\n\nUsage:\n.spam <number> <group_jid> <message>\n.spam <group_jid> <message>\n.spam <group_jid>\n\nReply usage:\n[Reply] .spam <number> <group_jid>\n[Reply] .spam <group_jid>\n\nLimits:\n• Max 100 messages\n• Text only"
      }, {
        quoted: _0x5fa3bc
      });
    }
    if (!_0x54d805) {
      _0x54d805 = _0x426e7a.length > 0 ? _0x426e7a : "🗿 DIFASI BOT check";
    }
    if (_0x2ab9b9 > 100) {
      return _0x1ed9c1.sendMessage(_0x519a51, {
        text: "❌ Maximum 100 messages allowed!"
      }, {
        quoted: _0x5fa3bc
      });
    }
    if (_0x2ab9b9 < 1) {
      return _0x1ed9c1.sendMessage(_0x519a51, {
        text: "❌ Count must be at least 1!"
      }, {
        quoted: _0x5fa3bc
      });
    }
    await _0x1ed9c1.sendMessage(_0x519a51, {
      text: "⏳ Sending " + _0x2ab9b9 + " message(s)...\n📝 \"" + _0x54d805.substring(0, 50) + (_0x54d805.length > 50 ? "..." : "") + "\""
    }, {
      quoted: _0x5fa3bc
    });
    let _0x504fe1 = 0;
    let _0x3bce60 = 0;
    for (let _0x17f339 = 0; _0x17f339 < _0x2ab9b9; _0x17f339++) {
      try {
        await _0x1ed9c1.sendMessage(_0x4bf231, {
          text: _0x54d805
        });
        _0x504fe1++;
        await new Promise(_0x492287 => setTimeout(_0x492287, 500));
      } catch (_0x4a6ee9) {
        console.error("[VANGSEND] Failed on message " + (_0x17f339 + 1) + ":", _0x4a6ee9.message);
        _0x3bce60++;
        if (_0x3bce60 >= 5) {
          return _0x1ed9c1.sendMessage(_0x519a51, {
            text: "⚠️ Stopped early!\n✅ Sent: " + _0x504fe1 + "\n❌ Failed: " + _0x3bce60
          }, {
            quoted: _0x5fa3bc
          });
        }
      }
    }
    await _0x1ed9c1.sendMessage(_0x519a51, {
      text: "✅ Done!\n📊 Sent: " + _0x504fe1 + "/" + _0x2ab9b9 + (_0x3bce60 > 0 ? "\n❌ Failed: " + _0x3bce60 : "")
    }, {
      quoted: _0x5fa3bc
    });
  } catch (_0x56e6ad) {
    console.error("[VANGSEND ERROR]", _0x56e6ad);
    await _0x1ed9c1.sendMessage(_0x519a51, {
      text: "❌ Failed!\n\nError: " + _0x56e6ad.message
    }, {
      quoted: _0x5fa3bc
    });
  }
};