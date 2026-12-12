const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module.exports = async _0x12c40c => {
  const {
    sock: _0x3f948c,
    jid: _0x142013,
    msg: _0x5dffef
  } = _0x12c40c;
  const _0x2c28ed = !_0x142013.endsWith("@g.us");
  try {
    const _0x265287 = proto.Message.InteractiveMessage.create({
      body: proto.Message.InteractiveMessage.Body.create({
        text: "🚀 *╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖* 🚀\n\nSelect an option below to proceed:"
      }),
      footer: proto.Message.InteractiveMessage.Footer.create({
        text: "Powered by NativeFlow"
      }),
      nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
        buttons: [{
          name: "cta_url",
          buttonParamsJson: JSON.stringify({
            display_text: "🌐 Visit Website",
            url: "https://github.com/Forexweav/DIFASI-DEV",
            merchant_url: "https://github.com/Forexweav/DIFASI-DEV"
          })
        }, {
          name: "cta_copy",
          buttonParamsJson: JSON.stringify({
            display_text: "📋 Copy Code",
            copy_code: "VANGUARD2026"
          })
        }],
        messageParamsJson: "{}"
      })
    });
    const _0x44cf70 = generateWAMessageFromContent(_0x142013, {
      interactiveMessage: _0x265287
    }, {
      quoted: _0x5dffef,
      userJid: _0x3f948c.user.id
    });
    const _0x45e27e = [];
    if (_0x2c28ed) {
      _0x45e27e.push({
        tag: "bot",
        attrs: {
          biz_bot: "1"
        }
      });
      _0x45e27e.push({
        tag: "biz",
        attrs: {}
      });
    } else {
      _0x45e27e.push({
        tag: "biz",
        attrs: {}
      });
    }
    await _0x3f948c.relayMessage(_0x142013, _0x44cf70.message, {
      messageId: _0x44cf70.key.id,
      additionalNodes: _0x45e27e
    });
    await _0x3f948c.sendMessage(_0x142013, {
      text: "✅ Interactive sent!"
    }, {
      quoted: _0x5dffef
    });
  } catch (_0x32c2bc) {
    console.error("❌ REAL ERROR:", _0x32c2bc);
    await _0x3f948c.sendMessage(_0x142013, {
      text: "❌ Error: " + _0x32c2bc.message
    }, {
      quoted: _0x5dffef
    });
  }
};