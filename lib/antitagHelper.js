'use strict';

const {
  addWarn,
  resetWarns,
  jidToNum
} = require("./utils");
const emojiBlob = require("./emojiBlob.json");
const SKIN_TONES = ["🏻", "🏼", "🏽", "🏾", "🏿"];
const INVISIBLE_RE = /[\u200B-\u200D\u2060\uFEFF\u180E]/g;
const EMOJI_LIST = Array.isArray(emojiBlob) ? [...new Set(emojiBlob)].filter(Boolean) : [];
EMOJI_LIST.sort((_0x4b5c2b, _0x120c75) => String(_0x120c75).length - String(_0x4b5c2b).length);
function normalizeJid(_0x2e171c) {
  if (!_0x2e171c || typeof _0x2e171c !== "string") {
    return "";
  }
  return _0x2e171c.replace(/:[0-9]+@/, "@").trim();
}
function stripSkinTones(_0x45c1e5) {
  let _0x2ce192 = _0x45c1e5 || "";
  for (const _0x56d789 of SKIN_TONES) {
    _0x2ce192 = _0x2ce192.split(_0x56d789).join("");
  }
  return _0x2ce192;
}
function stripInvisible(_0x2b9da6) {
  return (_0x2b9da6 || "").replace(INVISIBLE_RE, "");
}
function stripKnownEmojis(_0x3961ec) {
  let _0x5d0431 = _0x3961ec || "";
  for (const _0x4c4864 of EMOJI_LIST) {
    if (_0x4c4864 && _0x5d0431.includes(_0x4c4864)) {
      _0x5d0431 = _0x5d0431.split(_0x4c4864).join("");
    }
  }
  return _0x5d0431;
}
function sanitizeText(_0x1e9a72) {
  if (!_0x1e9a72 || typeof _0x1e9a72 !== "string") {
    return "";
  }
  let _0x32e04d = _0x1e9a72.normalize("NFKC");
  _0x32e04d = stripSkinTones(_0x32e04d);
  _0x32e04d = stripInvisible(_0x32e04d);
  _0x32e04d = stripKnownEmojis(_0x32e04d);
  _0x32e04d = _0x32e04d.replace(/\s+/g, " ").trim();
  return _0x32e04d;
}
function extractAllText(_0x2f32ca) {
  if (!_0x2f32ca || typeof _0x2f32ca !== "object") {
    return "";
  }
  const _0xc24b3f = [];
  function _0x2612f9(_0x1ad78b) {
    if (!_0x1ad78b || typeof _0x1ad78b !== "object") {
      return;
    }
    if (typeof _0x1ad78b.conversation === "string") {
      _0xc24b3f.push(_0x1ad78b.conversation);
    }
    if (typeof _0x1ad78b.text === "string") {
      _0xc24b3f.push(_0x1ad78b.text);
    }
    if (typeof _0x1ad78b.caption === "string") {
      _0xc24b3f.push(_0x1ad78b.caption);
    }
    if (_0x1ad78b.extendedTextMessage?.text) {
      _0xc24b3f.push(_0x1ad78b.extendedTextMessage.text);
    }
    if (_0x1ad78b.imageMessage?.caption) {
      _0xc24b3f.push(_0x1ad78b.imageMessage.caption);
    }
    if (_0x1ad78b.videoMessage?.caption) {
      _0xc24b3f.push(_0x1ad78b.videoMessage.caption);
    }
    if (_0x1ad78b.documentMessage?.caption) {
      _0xc24b3f.push(_0x1ad78b.documentMessage.caption);
    }
    if (_0x1ad78b.buttonsResponseMessage?.selectedButtonId) {
      _0xc24b3f.push(_0x1ad78b.buttonsResponseMessage.selectedButtonId);
    }
    if (_0x1ad78b.listResponseMessage?.singleSelectReply?.selectedRowId) {
      _0xc24b3f.push(_0x1ad78b.listResponseMessage.singleSelectReply.selectedRowId);
    }
    for (const [_0x2bf442, _0x3c166c] of Object.entries(_0x1ad78b)) {
      if (_0x2bf442 === "quotedMessage") {
        continue;
      }
      if (_0x3c166c && typeof _0x3c166c === "object" && !Array.isArray(_0x3c166c)) {
        _0x2612f9(_0x3c166c);
      }
    }
  }
  _0x2612f9(_0x2f32ca);
  return _0xc24b3f.join(" ");
}
function filterByParticipants(_0x1c50cf, _0x59aed1) {
  if (!Array.isArray(_0x59aed1) || !_0x59aed1.length) {
    return _0x1c50cf;
  }
  const _0x4dd0a4 = new Set(_0x59aed1.map(normalizeJid).filter(Boolean));
  return _0x1c50cf.filter(_0x3ab19f => _0x4dd0a4.has(normalizeJid(_0x3ab19f)));
}
function extractMentions(_0x4ae76f, _0x1714a2 = [], _0x55c123 = []) {
  const _0x2fa387 = new Set();
  if (Array.isArray(_0x1714a2)) {
    for (const _0x5c543b of _0x1714a2) {
      if (typeof _0x5c543b === "string" && _0x5c543b.includes("@")) {
        _0x2fa387.add(normalizeJid(_0x5c543b));
      }
    }
  }
  try {
    const _0x347585 = [...(_0x4ae76f?.message?.extendedTextMessage?.contextInfo?.mentionedJid || []), ...(_0x4ae76f?.message?.imageMessage?.contextInfo?.mentionedJid || []), ...(_0x4ae76f?.message?.videoMessage?.contextInfo?.mentionedJid || []), ...(_0x4ae76f?.message?.documentMessage?.contextInfo?.mentionedJid || []), ...(_0x4ae76f?.message?.buttonsResponseMessage?.contextInfo?.mentionedJid || []), ...(_0x4ae76f?.message?.listResponseMessage?.contextInfo?.mentionedJid || [])];
    for (const _0x5c8d8c of _0x347585) {
      if (typeof _0x5c8d8c === "string" && _0x5c8d8c.includes("@")) {
        _0x2fa387.add(normalizeJid(_0x5c8d8c));
      }
    }
  } catch (_0x313b3b) {}
  const _0x279927 = extractAllText(_0x4ae76f?.message || {});
  const _0x470d01 = sanitizeText(_0x279927);
  if (_0x470d01) {
    const _0x300ee3 = /@(\d{7,15})\b/g;
    let _0x2e5b;
    while ((_0x2e5b = _0x300ee3.exec(_0x470d01)) !== null) {
      _0x2fa387.add(normalizeJid(_0x2e5b[1] + "@s.whatsapp.net"));
    }
    const _0x778e60 = /@(\d{7,15}@s\.whatsapp\.net)/g;
    while ((_0x2e5b = _0x778e60.exec(_0x470d01)) !== null) {
      _0x2fa387.add(normalizeJid(_0x2e5b[1]));
    }
    const _0x577b79 = /@(lid:[a-zA-Z0-9_-]+@lid\.whatsapp\.net)/g;
    while ((_0x2e5b = _0x577b79.exec(_0x470d01)) !== null) {
      _0x2fa387.add(normalizeJid(_0x2e5b[1]));
    }
    const _0x78c784 = /\b(lid:[a-zA-Z0-9_-]+)\b/g;
    while ((_0x2e5b = _0x78c784.exec(_0x470d01)) !== null) {
      _0x2fa387.add(normalizeJid(_0x2e5b[1] + "@lid.whatsapp.net"));
    }
  }
  return filterByParticipants(Array.from(_0x2fa387), _0x55c123);
}
async function punishTagger({
  sock: _0x556a25,
  jid: _0x31c90c,
  msg: _0x254032,
  sender: _0x152143,
  action: _0xe8fd6b,
  violationType: _0x161831
}) {
  const _0x1ff2d4 = jidToNum(_0x152143);
  try {
    await _0x556a25.sendMessage(_0x31c90c, {
      delete: _0x254032.key
    });
  } catch (_0x253b6) {}
  if (_0xe8fd6b === "delete") {
    return;
  }
  if (_0xe8fd6b === "kick" || _0xe8fd6b === "remove") {
    try {
      await _0x556a25.groupParticipantsUpdate(_0x31c90c, [_0x152143], "remove");
    } catch (_0x475479) {
      return;
    }
    if (_0xe8fd6b === "remove") {
      const _0x367428 = _0x161831 === "antitagadmin" ? "tagging admins" : "tagging members";
      try {
        await _0x556a25.sendMessage(_0x31c90c, {
          text: "🚫 @" + _0x1ff2d4 + " removed for " + _0x367428 + ".",
          mentions: [_0x152143]
        });
      } catch (_0x3b511c) {}
    }
    return;
  }
  const _0x21ff63 = addWarn(_0x31c90c, _0x1ff2d4, _0x161831);
  if (_0x21ff63 >= 3) {
    resetWarns(_0x31c90c, _0x1ff2d4);
    try {
      await _0x556a25.groupParticipantsUpdate(_0x31c90c, [_0x152143], "remove");
      await _0x556a25.sendMessage(_0x31c90c, {
        text: "🚨 @" + _0x1ff2d4 + " removed after 3 warnings!",
        mentions: [_0x152143]
      });
    } catch (_0x3d5c90) {}
    return;
  }
  const _0x1eb503 = _0x161831 === "antitagadmin" ? "Do not tag admins!" : "Do not tag members!";
  try {
    await _0x556a25.sendMessage(_0x31c90c, {
      text: "⚠️ *Warning " + _0x21ff63 + "/3* — @" + _0x1ff2d4 + "\n" + _0x1eb503,
      mentions: [_0x152143]
    });
  } catch (_0x2c80de) {}
}
module.exports = {
  extractMentions: extractMentions,
  punishTagger: punishTagger,
  sanitizeText: sanitizeText,
  normalizeJid: normalizeJid,
  stripSkinTones: stripSkinTones,
  stripInvisible: stripInvisible,
  stripKnownEmojis: stripKnownEmojis,
  filterByParticipants: filterByParticipants,
  extractAllText: extractAllText
};