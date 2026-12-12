const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module.exports = async _0x4ba8a8 => {
  const {
    sock: _0x47bd9a,
    jid: _0x1364d9,
    msg: _0x3018bb
  } = _0x4ba8a8;
  const _0x1838b1 = !_0x1364d9.endsWith("@g.us");
  try {
    const _0x253f85 = proto.Message.InteractiveMessage.create({
      body: proto.Message.InteractiveMessage.Body.create({
        text: "🚀 *╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖* 🚀\n\nSelect an option below:"
      }),
      footer: proto.Message.InteractiveMessage.Footer.create({
        text: "Powered by Manual NativeFlow"
      }),
      nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
        buttons: [{
          name: "quick_reply",
          buttonParamsJson: JSON.stringify({
            display_text: "✨ Option A",
            id: "opt_a"
          })
        }, {
          name: "cta_url",
          buttonParamsJson: JSON.stringify({
            display_text: "🌐 Visit Website",
            url: "https://github.com/Forexweav/DIFASI-DEV",
            merchant_url: "https://github.com/Forexweav/DIFASI-DEV"
          })
        }, {
          name: "single_select",
          buttonParamsJson: JSON.stringify({
            title: "📋 Open Menu",
            sections: [{
              title: "Categories",
              rows: [{
                title: "Downloads",
                description: "Get files",
                id: "dl"
              }, {
                title: "Settings",
                description: "Change config",
                id: "cfg"
              }]
            }]
          })
        }],
        messageParamsJson: "{}",
        messageVersion: 1
      })
    });
    const _0x574994 = generateWAMessageFromContent(_0x1364d9, {
      interactiveMessage: _0x253f85
    }, {
      quoted: _0x3018bb,
      userJid: _0x47bd9a.user.id
    });
    const _0x5cbe0a = [];
    if (_0x1838b1) {
      _0x5cbe0a.push({
        tag: "bot",
        attrs: {
          biz_bot: "1"
        }
      });
      _0x5cbe0a.push({
        tag: "biz",
        attrs: {}
      });
    } else {
      _0x5cbe0a.push({
        tag: "biz",
        attrs: {}
      });
    }
    await _0x47bd9a.relayMessage(_0x1364d9, _0x574994.message, {
      messageId: _0x574994.key.id,
      additionalNodes: _0x5cbe0a
    });
    await _0x47bd9a.sendMessage(_0x1364d9, {
      text: "✅ Interactive sent!"
    }, {
      quoted: _0x3018bb
    });
  } catch (_0x4269ff) {
    console.error("❌ REAL ERROR:", _0x4269ff);
    await _0x47bd9a.sendMessage(_0x1364d9, {
      text: "❌ Error: " + _0x4269ff.message
    }, {
      quoted: _0x3018bb
    });
  }
};