let yts = null;
try {
  yts = require("yt-search");
} catch {
  yts = null;
}
const {
  generateWAMessageFromContent,
  proto,
  prepareWAMessageMedia
} = require("@whiskeysockets/baileys");
module.exports = async _0xe305c0 => {
  const {
    sock: _0x4c6803,
    jid: _0x8aa6b6,
    msg: _0x10144,
    reply: _0x25e70e,
    args: _0x4b4037
  } = _0xe305c0;
  const _0x5ab51e = _0x4b4037.join(" ").trim();
  if (!_0x5ab51e) {
    return _0x25e70e("🎥 *YouTube Search*\n\nUsage: *.yts* <search term>\n\nExample:\n*.yts* shape of you\n*.yts* latest afrobeats 2026");
  }
  await _0x25e70e("🔍 Searching YouTube for: *" + _0x5ab51e + "*...");
  try {
    let _0xeffadd = [];
    try {
      const _0x4a9fc2 = await fetch("https://api.nexray.eu.cc/search/youtube?q=" + encodeURIComponent(_0x5ab51e), {
        headers: {
          "User-Agent": "VANGUARD-MD/1.0"
        }
      });
      const _0x1c6ff4 = await _0x4a9fc2.json();
      if (_0x1c6ff4?.status && Array.isArray(_0x1c6ff4.result) && _0x1c6ff4.result.length) {
        _0xeffadd = _0x1c6ff4.result.slice(0, 6).map(_0x37746a => ({
          title: _0x37746a.title,
          author: {
            name: _0x37746a.channel || "Unknown"
          },
          timestamp: _0x37746a.duration || "—",
          views: _0x37746a.views || "—",
          url: _0x37746a.url || "https://www.youtube.com/watch?v=" + _0x37746a.id,
          thumbnail: _0x37746a.image_url || "https://i.ytimg.com/vi/" + _0x37746a.id + "/hq720.jpg",
          image: _0x37746a.image_url || "https://i.ytimg.com/vi/" + _0x37746a.id + "/hq720.jpg"
        }));
      }
    } catch (_0x982d18) {
      console.error("[YTS API ERROR]", _0x982d18.message);
    }
    if (!_0xeffadd.length && yts) {
      try {
        const _0x48ebb2 = await yts(_0x5ab51e);
        if (_0x48ebb2.videos?.length) {
          _0xeffadd = _0x48ebb2.videos.slice(0, 6).map(_0x4ffba3 => ({
            title: _0x4ffba3.title,
            author: {
              name: _0x4ffba3.author?.name || "Unknown"
            },
            timestamp: _0x4ffba3.timestamp || "—",
            views: typeof _0x4ffba3.views === "number" ? _0x4ffba3.views.toLocaleString() : _0x4ffba3.views || "—",
            url: _0x4ffba3.url,
            thumbnail: _0x4ffba3.thumbnail || _0x4ffba3.image,
            image: _0x4ffba3.thumbnail || _0x4ffba3.image
          }));
        }
      } catch (_0xcdb34e) {
        console.error("[YTS FALLBACK ERROR]", _0xcdb34e.message);
      }
    }
    if (!_0xeffadd.length) {
      return _0x25e70e("❌ No results found on YouTube. API might be down, try again later.");
    }
    const _0xfdb750 = [];
    for (const _0xdf39f7 of _0xeffadd) {
      let _0x5444d8 = proto.Message.InteractiveMessage.Header.create({
        title: _0xdf39f7.title.slice(0, 60),
        subtitle: _0xdf39f7.author.name,
        hasMediaAttachment: false
      });
      try {
        const _0x3fffd9 = await prepareWAMessageMedia({
          image: {
            url: _0xdf39f7.thumbnail || _0xdf39f7.image
          }
        }, {
          upload: _0x4c6803.waUploadToServer
        });
        if (_0x3fffd9?.imageMessage) {
          _0x5444d8 = proto.Message.InteractiveMessage.Header.create({
            title: _0xdf39f7.title.slice(0, 60),
            subtitle: _0xdf39f7.author.name,
            hasMediaAttachment: true,
            imageMessage: _0x3fffd9.imageMessage
          });
        }
      } catch (_0x2871a0) {
        console.warn("[YTS] Thumbnail prep failed, using text-only card:", _0x2871a0.message);
      }
      const _0x408503 = typeof _0xdf39f7.views === "number" ? _0xdf39f7.views.toLocaleString() : _0xdf39f7.views;
      const _0xdbef07 = proto.Message.InteractiveMessage.create({
        header: _0x5444d8,
        body: proto.Message.InteractiveMessage.Body.create({
          text: "⏱️ " + _0xdf39f7.timestamp + "  •  👀 " + _0x408503 + " views"
        }),
        footer: proto.Message.InteractiveMessage.Footer.create({
          text: _0xdf39f7.author.name
        }),
        nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
          buttons: [{
            name: "cta_url",
            buttonParamsJson: JSON.stringify({
              display_text: "▶️ Watch",
              url: _0xdf39f7.url
            })
          }, {
            name: "cta_copy",
            buttonParamsJson: JSON.stringify({
              display_text: "📋 Copy Link",
              copy_code: _0xdf39f7.url
            })
          }],
          messageParamsJson: "{}"
        })
      });
      _0xfdb750.push(_0xdbef07);
    }
    const _0x1c0753 = proto.Message.InteractiveMessage.create({
      body: proto.Message.InteractiveMessage.Body.create({
        text: "🎥 *YouTube Search Results*\n🔎 Query: *" + _0x5ab51e + "*"
      }),
      footer: proto.Message.InteractiveMessage.Footer.create({
        text: "Swipe to browse →"
      }),
      carouselMessage: proto.Message.InteractiveMessage.CarouselMessage.create({
        cards: _0xfdb750,
        carouselCardType: 1,
        messageVersion: 1
      })
    });
    const _0x50abc6 = generateWAMessageFromContent(_0x8aa6b6, {
      interactiveMessage: _0x1c0753
    }, {
      quoted: _0x10144,
      userJid: _0x4c6803.user.id
    });
    const _0x14da4c = {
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
    await _0x4c6803.relayMessage(_0x8aa6b6, _0x50abc6.message, {
      messageId: _0x50abc6.key.id,
      additionalNodes: [_0x14da4c]
    });
  } catch (_0x47a208) {
    console.error("[YTS ERROR]", _0x47a208);
    await _0x25e70e("❌ Failed to build YouTube carousel. Try again later.");
  }
};