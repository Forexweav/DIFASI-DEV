const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module.exports = async _0x295224 => {
  const {
    sock: _0x21795c,
    jid: _0x173c46,
    msg: _0x346f76
  } = _0x295224;
  try {
    const _0x4ef1ec = proto.Message.InteractiveMessage.create({
      body: proto.Message.InteractiveMessage.Body.create({
        text: "🚀 *╭┴𝑫𝑰𝑭𝑨𝑺𝑰 𝑩❍𝑻🤖* 🚀\n\nSelect an option below to proceed:"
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
        messageParamsJson: "{}"
      })
    });
    const _0x5b15de = generateWAMessageFromContent(_0x173c46, {
      interactiveMessage: _0x4ef1ec
    }, {
      quoted: _0x346f76,
      userJid: _0x21795c.user.id
    });
    const _0x3c447a = {
      tag: "biz",
      attrs: {},
      content: [{
        tag: "interactive",
        attrs: {
          type: "native_flow",
          v: "1"
        },
        content: [{
          tag: "native_flow",
          attrs: {
            v: "9",
            name: "mixed"
          }
        }]
      }]
    };
    await _0x21795c.relayMessage(_0x173c46, _0x5b15de.message, {
      messageId: _0x5b15de.key.id,
      additionalNodes: [_0x3c447a]
    });
    await _0x21795c.sendMessage(_0x173c46, {
      text: "✅ Interactive sent!"
    }, {
      quoted: _0x346f76
    });
  } catch (_0x27e6fb) {
    console.error("❌ REAL ERROR:", _0x27e6fb);
    await _0x21795c.sendMessage(_0x173c46, {
      text: "❌ Error: " + _0x27e6fb.message
    }, {
      quoted: _0x346f76
    });
  }
};