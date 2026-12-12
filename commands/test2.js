const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
module.exports = async _0x58d806 => {
  const {
    sock: _0x72e58,
    jid: _0x132da5,
    msg: _0x10acab
  } = _0x58d806;
  try {
    const _0x32aa21 = proto.Message.InteractiveMessage.create({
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
        messageParamsJson: "{}",
        messageVersion: 1
      })
    });
    const _0x2e8067 = generateWAMessageFromContent(_0x132da5, {
      interactiveMessage: _0x32aa21
    }, {
      quoted: _0x10acab,
      userJid: _0x72e58.user.id
    });
    const _0x3f2271 = {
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
    const _0x120467 = {
      tag: "bot",
      attrs: {
        biz_bot: "1"
      }
    };
    await _0x72e58.relayMessage(_0x132da5, _0x2e8067.message, {
      messageId: _0x2e8067.key.id,
      additionalNodes: [_0x3f2271, _0x120467]
    });
  } catch (_0x269367) {
    console.error("❌ REAL ERROR:", _0x269367);
    await _0x72e58.sendMessage(_0x132da5, {
      text: "❌ Error: " + _0x269367.message
    }, {
      quoted: _0x10acab
    });
  }
};