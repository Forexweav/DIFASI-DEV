module.exports = async _0x1ec6bf => {
  const {
    sock: _0x36f949,
    jid: _0x5c6faf,
    msg: _0x354f38,
    quoted: _0x77aa1e,
    isSudo: _0xf7f701,
    args: _0x3f8240
  } = _0x1ec6bf;
  if (!_0xf7f701) {
    return _0x36f949.sendMessage(_0x5c6faf, {
      text: "❌ Only owner/sudo can use this command!"
    }, {
      quoted: _0x354f38
    });
  }
  try {
    let _0x35f79c = _0x3f8240.join(" ").trim();
    let _0xd403c0 = 3;
    let _0x5f1b42 = null;
    let _0x3a1183 = null;
    if (_0x77aa1e?.message) {
      const _0x286a0a = _0x77aa1e.message;
      const _0x543ee1 = ["imageMessage", "videoMessage", "audioMessage", "stickerMessage", "documentMessage"];
      const _0x2ce496 = Object.keys(_0x286a0a)[0];
      if (_0x543ee1.includes(_0x2ce496)) {
        return _0x36f949.sendMessage(_0x5c6faf, {
          text: "❌ Media and stickers are not allowed!\nOnly text messages can be spammed."
        }, {
          quoted: _0x354f38
        });
      }
      _0x3a1183 = _0x286a0a.conversation || _0x286a0a.extendedTextMessage?.text || _0x286a0a.text || null;
      if (!_0x3a1183) {
        return _0x36f949.sendMessage(_0x5c6faf, {
          text: "❌ Quoted message has no text content!"
        }, {
          quoted: _0x354f38
        });
      }
      if (_0x3f8240.length > 0) {
        const _0x35f1bc = parseInt(_0x3f8240[0]);
        if (!isNaN(_0x35f1bc) && _0x35f1bc > 0 && _0x35f1bc <= 100) {
          _0xd403c0 = _0x35f1bc;
          _0x3f8240.shift();
          _0x35f79c = _0x3f8240.join(" ").trim();
        }
      }
    } else if (_0x3f8240.length > 0) {
      const _0x330b90 = parseInt(_0x3f8240[0]);
      if (!isNaN(_0x330b90) && _0x330b90 > 0 && _0x330b90 <= 100) {
        _0xd403c0 = _0x330b90;
        _0x3f8240.shift();
        _0x35f79c = _0x3f8240.join(" ").trim();
      }
    }
    const _0x3c5f9f = _0x35f79c.match(/\d+@g\.us/);
    if (_0x3c5f9f) {
      _0x5f1b42 = _0x3c5f9f[0];
      _0x35f79c = _0x35f79c.replace(_0x5f1b42, "").trim();
    }
    if (!_0x5f1b42) {
      return _0x36f949.sendMessage(_0x5c6faf, {
        text: "❌ No valid group JID found!\n\nUse .alljid to get the JID of the group you want to target.\n\nUsage:\n.vangsend <number> <group_jid> <message>\n.vangsend <group_jid> <message>\n.vangsend <group_jid>\n\nReply usage:\n[Reply] .vangsend <number> <group_jid>\n[Reply] .vangsend <group_jid>\n\nLimits:\n• Max 100 messages\n• Text only"
      }, {
        quoted: _0x354f38
      });
    }
    if (!_0x3a1183) {
      _0x3a1183 = _0x35f79c.length > 0 ? _0x35f79c : "🗿 DIFASI BOT check";
    }
    if (_0xd403c0 > 100) {
      return _0x36f949.sendMessage(_0x5c6faf, {
        text: "❌ Maximum 100 messages allowed!"
      }, {
        quoted: _0x354f38
      });
    }
    if (_0xd403c0 < 1) {
      return _0x36f949.sendMessage(_0x5c6faf, {
        text: "❌ Count must be at least 1!"
      }, {
        quoted: _0x354f38
      });
    }
    await _0x36f949.sendMessage(_0x5c6faf, {
      text: "⏳ Sending " + _0xd403c0 + " message(s)...\n📝 \"" + _0x3a1183.substring(0, 50) + (_0x3a1183.length > 50 ? "..." : "") + "\""
    }, {
      quoted: _0x354f38
    });
    let _0x24bead = 0;
    let _0x655194 = 0;
    for (let _0x8cb85b = 0; _0x8cb85b < _0xd403c0; _0x8cb85b++) {
      try {
        await _0x36f949.sendMessage(_0x5f1b42, {
          text: _0x3a1183
        });
        _0x24bead++;
        await new Promise(_0xb1d5bc => setTimeout(_0xb1d5bc, 500));
      } catch (_0x5dc653) {
        console.error("[VANGSEND] Failed on message " + (_0x8cb85b + 1) + ":", _0x5dc653.message);
        _0x655194++;
        if (_0x655194 >= 5) {
          return _0x36f949.sendMessage(_0x5c6faf, {
            text: "⚠️ Stopped early!\n✅ Sent: " + _0x24bead + "\n❌ Failed: " + _0x655194
          }, {
            quoted: _0x354f38
          });
        }
      }
    }
    await _0x36f949.sendMessage(_0x5c6faf, {
      text: "✅ Done!\n📊 Sent: " + _0x24bead + "/" + _0xd403c0 + (_0x655194 > 0 ? "\n❌ Failed: " + _0x655194 : "")
    }, {
      quoted: _0x354f38
    });
  } catch (_0x41185f) {
    console.error("[VANGSEND ERROR]", _0x41185f);
    await _0x36f949.sendMessage(_0x5c6faf, {
      text: "❌ Failed!\n\nError: " + _0x41185f.message
    }, {
      quoted: _0x354f38
    });
  }
};