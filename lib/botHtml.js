'use strict';

const crypto = require("crypto");
let generateMessageID = null;
try {
  ({
    generateMessageID
  } = require("@whiskeysockets/baileys"));
} catch (_0x301ea0) {}
function makeMessageId() {
  if (typeof generateMessageID === "function") {
    try {
      return generateMessageID();
    } catch (_0x439b0b) {}
  }
  return "VA" + crypto.randomBytes(8).toString("hex").toUpperCase();
}
async function sendHtml(_0x435d80, _0x50e5d0, _0x90194, _0x49d830) {
  const _0x30dc49 = _0x50e5d0.remoteJid;
  if (!_0x30dc49) {
    throw new Error("sendHtml: missing remoteJid");
  }
  const _0x41926a = "bot-html-" + Date.now();
  const _0x599a1b = _0x49d830 || "DIFASI";
  const _0x4dcec2 = Buffer.from(JSON.stringify({
    response_id: _0x41926a,
    sections: [{
      __typename: "GenAIUnifiedResponseSection",
      view_model: {
        __typename: "GenAISingleLayoutViewModel",
        primitive: {
          __typename: "GenAIBotProgressStatusPrimitive",
          title: "OPEN " + _0x599a1b.toUpperCase(),
          is_in_progress: true
        }
      }
    }],
    embedded_screens: [{
      title: _0x599a1b,
      content: [{
        __typename: "FOAIDNixelButtonSheets",
        tabs: [{
          id: "tab_0",
          tab_header: _0x599a1b,
          sections: [{
            __typename: "GenAIUnifiedResponseSection",
            view_model: {
              __typename: "GenAISingleLayoutViewModel",
              primitive: {
                __typename: "GenAIaeacdsnwHtmlPrimitive",
                payload: _0x90194,
                url: "https://vanguard.local",
                trusted_sources: ["vanguard.local"]
              }
            }
          }],
          step_entries: []
        }]
      }]
    }]
  }), "utf8").toString("base64");
  await _0x435d80.relayMessage(_0x30dc49, {
    messageContextInfo: {
      deviceListMetadata: {},
      deviceListMetadataVersion: 2,
      botMetadata: {
        messageDisclaimerText: "",
        botResponseId: _0x41926a
      }
    },
    botForwardedMessage: {
      message: {
        richResponseMessage: {
          messageType: 1,
          submessages: [{
            messageType: 2,
            messageText: _0x599a1b
          }],
          unifiedResponse: {
            data: Buffer.from(_0x4dcec2, "base64")
          },
          contextInfo: {
            forwardingScore: 1,
            isForwarded: true,
            forwardedAiBotMessageInfo: {
              botJid: "867051314767696@bot"
            },
            forwardOrigin: 4
          }
        }
      }
    }
  }, {
    messageId: makeMessageId(),
    useCachedGroupMetadata: false
  });
}
module.exports = {
  sendHtml: sendHtml
};