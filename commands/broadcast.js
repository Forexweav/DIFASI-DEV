'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const JID_RE = /^\d{10,}@g\.us$/;
const EXCEPT_KEYWORDS = new Set(["except", "/not"]);
const UNWRAP_KEYS = ["ephemeralMessage", "viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension", "documentWithCaptionMessage"];
function delay(_0x13640f) {
  return new Promise(_0x2f9ac6 => setTimeout(_0x2f9ac6, _0x13640f));
}
function randomDelay() {
  return Math.floor(Math.random() * 1500) + 1500;
}
function displayPrefix(_0x101529) {
  if (_0x101529 === "none" || _0x101529 === "" || _0x101529 == null) {
    return "";
  } else {
    return _0x101529;
  }
}
function unwrap(_0x278fb2) {
  if (!_0x278fb2) {
    return _0x278fb2;
  }
  for (const _0x4a6942 of UNWRAP_KEYS) {
    if (_0x278fb2[_0x4a6942] && _0x278fb2[_0x4a6942].message) {
      return unwrap(_0x278fb2[_0x4a6942].message);
    }
  }
  return _0x278fb2;
}
function detectType(_0x46c9aa) {
  if (!_0x46c9aa) {
    return null;
  }
  if (_0x46c9aa.conversation) {
    return "conversation";
  }
  if (_0x46c9aa.extendedTextMessage) {
    return "extendedTextMessage";
  }
  if (_0x46c9aa.imageMessage) {
    return "imageMessage";
  }
  if (_0x46c9aa.videoMessage) {
    return "videoMessage";
  }
  if (_0x46c9aa.audioMessage) {
    return "audioMessage";
  }
  if (_0x46c9aa.documentMessage) {
    return "documentMessage";
  }
  if (_0x46c9aa.stickerMessage) {
    return "stickerMessage";
  }
  return null;
}
function parseArgs(_0x4fe90b) {
  const _0x25d8b2 = [];
  let _0x389c19 = [..._0x4fe90b];
  if (_0x4fe90b.length && EXCEPT_KEYWORDS.has((_0x4fe90b[0] || "").toLowerCase())) {
    let _0x435901 = 1;
    while (_0x435901 < _0x4fe90b.length) {
      const _0x3812ba = String(_0x4fe90b[_0x435901]).split(",").map(_0x39fa2c => _0x39fa2c.trim()).filter(Boolean);
      if (!_0x3812ba.length || !_0x3812ba.every(_0xb35d23 => JID_RE.test(_0xb35d23))) {
        break;
      }
      for (const _0x446bac of _0x3812ba) {
        _0x25d8b2.push(_0x446bac);
      }
      _0x435901++;
    }
    if (_0x25d8b2.length) {
      _0x389c19 = _0x4fe90b.slice(_0x435901);
    }
  }
  return {
    excludes: _0x25d8b2,
    caption: _0x389c19.join(" ").trim()
  };
}
async function buildPayload(_0x1aed30, _0x51f3d2) {
  const {
    quoted: _0x45ff6b,
    msg: _0xda186c,
    jid: _0x15cae2,
    sock: _0x53367c
  } = _0x1aed30;
  if (!_0x45ff6b || !_0x45ff6b.message) {
    if (!_0x51f3d2) {
      return null;
    }
    return {
      text: _0x51f3d2
    };
  }
  const _0xf665c0 = unwrap(_0x45ff6b.message);
  const _0x4a6877 = detectType(_0xf665c0);
  if (_0x4a6877 === "conversation" || _0x4a6877 === "extendedTextMessage") {
    const _0x2bcb4b = _0xf665c0.conversation || _0xf665c0.extendedTextMessage && _0xf665c0.extendedTextMessage.text || "";
    const _0x359662 = _0x51f3d2 || _0x2bcb4b;
    if (!_0x359662) {
      return null;
    }
    return {
      text: _0x359662
    };
  }
  const _0x336be1 = _0x45ff6b.synthetic ? {
    key: _0xda186c.key,
    message: _0xda186c.message
  } : {
    key: {
      remoteJid: _0x15cae2,
      id: _0x45ff6b.stanzaId,
      fromMe: false
    },
    message: _0xf665c0
  };
  let _0x989996;
  try {
    _0x989996 = await downloadMediaMessage(_0x336be1, "buffer", {}, {
      logger: _0x53367c.logger || console,
      reuploadRequest: _0x53367c.updateMediaMessage
    });
  } catch (_0x32b285) {
    throw new Error("Media download failed: " + _0x32b285.message);
  }
  if (!_0x989996 || !_0x989996.length) {
    throw new Error("Downloaded media is empty");
  }
  if (_0x4a6877 === "stickerMessage") {
    return {
      sticker: _0x989996
    };
  }
  if (_0x4a6877 === "audioMessage") {
    return {
      audio: _0x989996,
      mimetype: _0xf665c0.audioMessage?.mimetype || "audio/ogg; codecs=opus",
      ptt: !!_0xf665c0.audioMessage?.ptt
    };
  }
  if (_0x4a6877 === "imageMessage") {
    const _0x2b2325 = {
      image: _0x989996,
      mimetype: _0xf665c0.imageMessage?.mimetype || "image/jpeg"
    };
    if (_0x51f3d2) {
      _0x2b2325.caption = _0x51f3d2;
    }
    return _0x2b2325;
  }
  if (_0x4a6877 === "videoMessage") {
    const _0x55c29f = {
      video: _0x989996,
      mimetype: _0xf665c0.videoMessage?.mimetype || "video/mp4"
    };
    if (_0x51f3d2) {
      _0x55c29f.caption = _0x51f3d2;
    }
    return _0x55c29f;
  }
  if (_0x4a6877 === "documentMessage") {
    const _0x46ed81 = {
      document: _0x989996,
      mimetype: _0xf665c0.documentMessage?.mimetype || "application/octet-stream",
      fileName: _0xf665c0.documentMessage?.fileName || "file"
    };
    if (_0x51f3d2) {
      _0x46ed81.caption = _0x51f3d2;
    }
    return _0x46ed81;
  }
  throw new Error("Unsupported media type");
}
module.exports = async _0x2076b2 => {
  const {
    sock: _0x57cbf8,
    isOwner: _0x2b9e19,
    isSudo: _0x5d5941,
    fromMe: _0x2bddaf,
    reply: _0x3aa1ad,
    react: _0x20c932,
    args: _0x478593,
    prefix: _0x386b12,
    command: _0x185f30
  } = _0x2076b2;
  if (!_0x2b9e19 && !_0x5d5941 && !_0x2bddaf) {
    return _0x3aa1ad("❌ Only *owner* or *sudo* can use this command.");
  }
  const _0x28544f = displayPrefix(_0x386b12);
  const _0x2a00f8 = "" + _0x28544f + _0x185f30;
  const {
    excludes: _0x6b116c,
    caption: _0x199dae
  } = parseArgs(_0x478593);
  let _0xdd9cc0;
  try {
    _0xdd9cc0 = await buildPayload(_0x2076b2, _0x199dae);
  } catch (_0x5f184c) {
    await _0x20c932("❌");
    return _0x3aa1ad("❌ " + _0x5f184c.message);
  }
  if (!_0xdd9cc0) {
    return _0x3aa1ad("📢 *BROADCAST*\n\n" + ("• `" + _0x2a00f8 + " <text>` — text to all groups\n") + ("• Reply / attach media + `" + _0x2a00f8 + " [caption]`\n") + ("• `" + _0x2a00f8 + " except <jid>[,<jid>...] [caption]`\n") + ("• `" + _0x2a00f8 + " /not <jid>[,<jid>...] [caption]`\n\n") + "_Supports: text, sticker, voice note, image, video, document_");
  }
  await _0x20c932("⏳");
  let _0x5c4cc9;
  try {
    const _0x2b7e30 = await _0x57cbf8.groupFetchAllParticipating();
    _0x5c4cc9 = Object.keys(_0x2b7e30 || {});
  } catch (_0x40e678) {
    await _0x20c932("❌");
    return _0x3aa1ad("❌ Failed to fetch groups: " + _0x40e678.message);
  }
  const _0xce8957 = new Set(_0x6b116c);
  const _0x137221 = _0x5c4cc9.filter(_0xdef6ee => !_0xce8957.has(_0xdef6ee));
  if (!_0x137221.length) {
    await _0x20c932("❌");
    return _0x3aa1ad("❌ No groups to broadcast to.");
  }
  let _0x28a84d = 0;
  let _0x3c7531 = 0;
  const _0x199afc = [];
  for (const _0x21020d of _0x137221) {
    try {
      await _0x57cbf8.sendMessage(_0x21020d, _0xdd9cc0);
      _0x28a84d++;
    } catch (_0x5ed518) {
      _0x3c7531++;
      if (_0x199afc.length < 5) {
        _0x199afc.push({
          target: _0x21020d,
          error: _0x5ed518.message
        });
      }
    }
    await delay(randomDelay());
  }
  await _0x20c932("✅");
  const _0x284783 = ["📢 *BROADCAST COMPLETE*", "✅ Success: *" + _0x28a84d + "*", "❌ Failed: *" + _0x3c7531 + "*", "🎯 Total targets: *" + _0x137221.length + "*"];
  if (_0x6b116c.length) {
    _0x284783.push("🚫 Excluded: *" + _0x6b116c.length + "*");
  }
  if (_0x199afc.length) {
    _0x284783.push("");
    _0x284783.push("*Failures:*");
    for (const _0x2442d9 of _0x199afc) {
      _0x284783.push("• " + _0x2442d9.target + " — " + String(_0x2442d9.error).slice(0, 60));
    }
  }
  return _0x3aa1ad(_0x284783.join("\n"));
};