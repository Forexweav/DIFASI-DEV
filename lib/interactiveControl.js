const {
  generateWAMessageFromContent,
  proto,
  prepareWAMessageMedia
} = require("@whiskeysockets/baileys");
const MAX_BUTTONS = 3;
const MAX_CARDS = 10;
function buildButton(_0x221ff1) {
  if (!_0x221ff1 || !_0x221ff1.type) {
    return null;
  }
  const _0x5f5cf0 = String(_0x221ff1.type).toLowerCase();
  switch (_0x5f5cf0) {
    case "reply":
    case "quick_reply":
      return {
        name: "quick_reply",
        buttonParamsJson: JSON.stringify({
          display_text: _0x221ff1.text || "Reply",
          id: _0x221ff1.id || "reply_" + Date.now()
        })
      };
    case "url":
    case "cta_url":
      if (!_0x221ff1.url) {
        return null;
      }
      return {
        name: "cta_url",
        buttonParamsJson: JSON.stringify({
          display_text: _0x221ff1.text || "Open",
          url: _0x221ff1.url,
          merchant_url: _0x221ff1.merchantUrl || _0x221ff1.url
        })
      };
    case "copy":
    case "cta_copy":
      if (_0x221ff1.copy == null) {
        return null;
      }
      return {
        name: "cta_copy",
        buttonParamsJson: JSON.stringify({
          display_text: _0x221ff1.text || "Copy",
          copy_code: String(_0x221ff1.copy)
        })
      };
    case "call":
    case "cta_call":
      if (!_0x221ff1.phone) {
        return null;
      }
      return {
        name: "cta_call",
        buttonParamsJson: JSON.stringify({
          display_text: _0x221ff1.text || "Call",
          phone_number: String(_0x221ff1.phone)
        })
      };
    case "select":
    case "single_select":
      if (!_0x221ff1.sections || !_0x221ff1.sections.length) {
        return null;
      }
      return {
        name: "single_select",
        buttonParamsJson: JSON.stringify({
          title: _0x221ff1.title || _0x221ff1.text || "Select",
          sections: _0x221ff1.sections
        })
      };
    default:
      return null;
  }
}
function buildNativeFlow(_0x1da547) {
  if (!Array.isArray(_0x1da547) || !_0x1da547.length) {
    return null;
  }
  const _0x29d991 = _0x1da547.map(buildButton).filter(Boolean).slice(0, MAX_BUTTONS);
  if (!_0x29d991.length) {
    return null;
  }
  return proto.Message.InteractiveMessage.NativeFlowMessage.create({
    buttons: _0x29d991,
    messageParamsJson: "{}"
  });
}
async function buildHeader(_0x18586c, _0x5a728c) {
  if (!_0x5a728c) {
    return null;
  }
  const _0x393de2 = {
    title: _0x5a728c.title || "",
    subtitle: _0x5a728c.subtitle || "",
    hasMediaAttachment: false
  };
  const _0x49bbc6 = _0x5a728c.imageUrl || _0x5a728c.videoUrl;
  if (!_0x49bbc6) {
    return proto.Message.InteractiveMessage.Header.create(_0x393de2);
  }
  try {
    const _0x14f0ec = _0x5a728c.imageUrl ? {
      image: {
        url: _0x5a728c.imageUrl
      }
    } : {
      video: {
        url: _0x5a728c.videoUrl
      },
      mimetype: "video/mp4"
    };
    const _0x33d5ce = await prepareWAMessageMedia(_0x14f0ec, {
      upload: _0x18586c.waUploadToServer
    });
    if (_0x33d5ce?.imageMessage) {
      _0x393de2.imageMessage = _0x33d5ce.imageMessage;
      _0x393de2.hasMediaAttachment = true;
    } else if (_0x33d5ce?.videoMessage) {
      _0x393de2.videoMessage = _0x33d5ce.videoMessage;
      _0x393de2.hasMediaAttachment = true;
    }
  } catch (_0x293883) {
    console.warn("[interactiveControl] header media failed:", _0x293883.message);
  }
  return proto.Message.InteractiveMessage.Header.create(_0x393de2);
}
async function buildCard(_0x54738e, _0x1b5be3) {
  const _0x3ee3a8 = await buildHeader(_0x54738e, _0x1b5be3.header);
  const _0x3084ba = buildNativeFlow(_0x1b5be3.buttons || []);
  return proto.Message.InteractiveMessage.create({
    ...(_0x3ee3a8 ? {
      header: _0x3ee3a8
    } : {}),
    body: proto.Message.InteractiveMessage.Body.create({
      text: _0x1b5be3.text || ""
    }),
    footer: proto.Message.InteractiveMessage.Footer.create({
      text: _0x1b5be3.footer || ""
    }),
    ...(_0x3084ba ? {
      nativeFlowMessage: _0x3084ba
    } : {})
  });
}
async function buildInteractiveMessage(_0x50272b, _0x5d1363 = {}) {
  const _0x3a964d = proto.Message.InteractiveMessage.Body.create({
    text: _0x5d1363.text || ""
  });
  const _0x539c78 = proto.Message.InteractiveMessage.Footer.create({
    text: _0x5d1363.footer || ""
  });
  const _0xda7f48 = _0x5d1363.mentions ? {
    mentionedJid: _0x5d1363.mentions
  } : undefined;
  if (Array.isArray(_0x5d1363.carousel) && _0x5d1363.carousel.length) {
    const _0x558cd0 = [];
    for (const _0x4053c4 of _0x5d1363.carousel.slice(0, MAX_CARDS)) {
      _0x558cd0.push(await buildCard(_0x50272b, _0x4053c4));
    }
    return proto.Message.InteractiveMessage.create({
      body: _0x3a964d,
      footer: _0x539c78,
      ...(_0xda7f48 ? {
        contextInfo: _0xda7f48
      } : {}),
      carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.create({
        cards: _0x558cd0,
        carouselCardType: _0x5d1363.carouselCardType ?? 1,
        messageVersion: 1
      })
    });
  }
  const _0x11644e = await buildHeader(_0x50272b, _0x5d1363.header);
  const _0x3c9141 = buildNativeFlow(_0x5d1363.buttons || []);
  return proto.Message.InteractiveMessage.create({
    ...(_0x11644e ? {
      header: _0x11644e
    } : {}),
    body: _0x3a964d,
    footer: _0x539c78,
    ...(_0xda7f48 ? {
      contextInfo: _0xda7f48
    } : {}),
    ...(_0x3c9141 ? {
      nativeFlowMessage: _0x3c9141
    } : {})
  });
}
function buildBizNode(_0x1ba5bc = {}) {
  const _0x36ac02 = _0x1ba5bc.flowName || "mixed";
  const _0x2b4bd8 = _0x1ba5bc.flowVersion || "9";
  return {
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
          v: _0x2b4bd8,
          name: _0x36ac02
        }
      }]
    }]
  };
}
async function sendInteractive(_0x39d239, _0x897c1 = {}) {
  const {
    sock: _0x3f3869,
    jid: _0x72e8e,
    msg: _0x5a9e1e
  } = _0x39d239;
  if (!_0x3f3869 || !_0x72e8e) {
    throw new Error("sendInteractive: ctx.sock and ctx.jid are required");
  }
  const _0x13bdfe = await buildInteractiveMessage(_0x3f3869, _0x897c1);
  const _0x22e53f = generateWAMessageFromContent(_0x72e8e, {
    interactiveMessage: _0x13bdfe
  }, {
    quoted: _0x5a9e1e,
    userJid: _0x3f3869.user.id
  });
  await _0x3f3869.relayMessage(_0x72e8e, _0x22e53f.message, {
    messageId: _0x22e53f.key.id,
    additionalNodes: [buildBizNode(_0x897c1)]
  });
  return _0x22e53f;
}
async function sendButtons(_0x44c642, {
  text: _0x7233be,
  footer: _0x35a61a,
  header: _0x3ea56c,
  buttons: _0x5e0d8c,
  mentions: _0x368d4f,
  ..._0x14f6ba
} = {}) {
  return sendInteractive(_0x44c642, {
    text: _0x7233be,
    footer: _0x35a61a,
    header: _0x3ea56c,
    buttons: _0x5e0d8c,
    mentions: _0x368d4f,
    ..._0x14f6ba
  });
}
async function sendSelect(_0x36326b, {
  text: _0x1c6efb,
  footer: _0xcd7748,
  header: _0x3879df,
  title: _0xb42929,
  sections: _0x406750,
  mentions: _0x227ebb,
  ..._0x5ba2e7
} = {}) {
  return sendInteractive(_0x36326b, {
    text: _0x1c6efb,
    footer: _0xcd7748,
    header: _0x3879df,
    mentions: _0x227ebb,
    buttons: [{
      type: "select",
      title: _0xb42929,
      sections: _0x406750
    }],
    ..._0x5ba2e7
  });
}
async function sendCarousel(_0x5de132, {
  text: _0x2b955d,
  footer: _0x83c429,
  cards: _0x31f93d,
  carouselCardType: _0x51cc11,
  mentions: _0x3ccabc,
  ..._0x5c8b0b
} = {}) {
  return sendInteractive(_0x5de132, {
    text: _0x2b955d,
    footer: _0x83c429,
    carousel: _0x31f93d,
    carouselCardType: _0x51cc11,
    mentions: _0x3ccabc,
    ..._0x5c8b0b
  });
}
module.exports = {
  sendInteractive: sendInteractive,
  sendButtons: sendButtons,
  sendSelect: sendSelect,
  sendCarousel: sendCarousel,
  buildInteractiveMessage: buildInteractiveMessage,
  buildBizNode: buildBizNode,
  buildButton: buildButton,
  buildNativeFlow: buildNativeFlow,
  MAX_BUTTONS: MAX_BUTTONS,
  MAX_CARDS: MAX_CARDS
};