const {
  jidToNum,
  numToJid
} = require("../lib/utils");
const {
  sendCarousel
} = require("../lib/interactiveControl");
const MAX_TARGETS = 10;
const FETCH_TIMEOUT_MS = 5000;
const FALLBACK_NUMBER = (process.env.OWNER_NUMBER || "").replace(/\D/g, "");
const isValidNumber = _0x359482 => typeof _0x359482 === "string" && /^\d{10,15}$/.test(_0x359482);
const extractNumber = _0x2651b6 => {
  if (!_0x2651b6) {
    return null;
  }
  if (_0x2651b6.id && _0x2651b6.id.endsWith("@s.whatsapp.net")) {
    const _0x4d2b76 = _0x2651b6.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x4d2b76)) {
      return _0x4d2b76;
    }
  }
  if (_0x2651b6.participantAlt && _0x2651b6.participantAlt.endsWith("@s.whatsapp.net")) {
    const _0x2e7768 = _0x2651b6.participantAlt.split("@")[0].split(":")[0];
    if (isValidNumber(_0x2e7768)) {
      return _0x2e7768;
    }
  }
  if (_0x2651b6.phoneNumber) {
    const _0x4ee347 = String(_0x2651b6.phoneNumber).replace(/[^0-9]/g, "");
    if (isValidNumber(_0x4ee347)) {
      return _0x4ee347;
    }
  }
  if (_0x2651b6.id && !_0x2651b6.id.includes("@lid")) {
    const _0x52c0ba = _0x2651b6.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x52c0ba)) {
      return _0x52c0ba;
    }
  }
  return null;
};
function collectMentions(_0x3b0935) {
  if (Array.isArray(_0x3b0935.mentions) && _0x3b0935.mentions.length) {
    return _0x3b0935.mentions;
  }
  const _0x58cfed = _0x3b0935.msg?.message || {};
  const _0x328187 = _0x58cfed.extendedTextMessage?.contextInfo || _0x58cfed.imageMessage?.contextInfo || _0x58cfed.videoMessage?.contextInfo || _0x58cfed.documentMessage?.contextInfo || _0x58cfed.stickerMessage?.contextInfo;
  if (Array.isArray(_0x328187?.mentionedJid)) {
    return _0x328187.mentionedJid;
  } else {
    return [];
  }
}
function fetchProfilePic(_0x15f1af, _0x583392) {
  const _0x3fa48e = new Promise((_0x326777, _0x3d1227) => setTimeout(() => _0x3d1227(new Error("TIMEOUT")), FETCH_TIMEOUT_MS));
  return Promise.race([_0x15f1af.profilePictureUrl(_0x583392, "image"), _0x3fa48e]).then(_0x2e008c => ({
    ok: true,
    url: _0x2e008c
  }), _0x4acbad => {
    const _0x4f55b7 = _0x4acbad?.message || "";
    if (_0x4f55b7 === "TIMEOUT") {
      return {
        ok: false,
        kind: "timeout"
      };
    }
    if (_0x4f55b7.includes("404") || _0x4f55b7.includes("not-authorized") || _0x4f55b7.includes("item-not-found")) {
      return {
        ok: false,
        kind: "no_pp"
      };
    }
    return {
      ok: false,
      kind: "failed",
      message: _0x4f55b7
    };
  });
}
function describeFailure(_0x43d1d0, _0x673c83) {
  if (_0x43d1d0 === "timeout") {
    return "Timed out";
  }
  if (_0x43d1d0 === "no_pp") {
    return "No profile picture";
  }
  return "Fetch failed: " + (_0x673c83 || "unknown");
}
module.exports = async _0x2eca3f => {
  const {
    reply: _0x481054,
    sock: _0x1b3867,
    jid: _0x12d3c5,
    msg: _0x429223,
    quoted: _0xd20846,
    args: _0xf1bbc2,
    isOwner: _0x2e305e,
    isSudo: _0x324797,
    config: _0x38a492
  } = _0x2eca3f;
  if (!_0x2e305e && !_0x324797) {
    return _0x481054("❌ Only owner and sudo users can use this command!");
  }
  const _0x55d342 = _0x38a492?.botName || "DIFASI BOT";
  const _0x56ee4e = new Map();
  for (const _0x6965df of collectMentions(_0x2eca3f)) {
    if (!_0x6965df) {
      continue;
    }
    const _0x51ee1b = jidToNum(_0x6965df);
    if (_0x51ee1b && !_0x56ee4e.has(_0x51ee1b)) {
      _0x56ee4e.set(_0x51ee1b, _0x6965df);
    }
  }
  if (_0xd20846?.sender) {
    const _0x4b5bac = jidToNum(_0xd20846.sender);
    if (_0x4b5bac && !_0x56ee4e.has(_0x4b5bac)) {
      _0x56ee4e.set(_0x4b5bac, _0xd20846.sender);
    }
  }
  for (const _0x4bcf83 of _0xf1bbc2 || []) {
    const _0x331b55 = String(_0x4bcf83).replace(/[^0-9]/g, "");
    if (_0x331b55.length >= 7 && !_0x56ee4e.has(_0x331b55)) {
      _0x56ee4e.set(_0x331b55, numToJid(_0x331b55));
    }
  }
  if (!_0x56ee4e.size) {
    return _0x481054("❌ Mention, reply to, or provide numbers!\n_Examples:_\n• _.getpp @user_\n• _.getpp @user1 @user2 @user3_\n• _.getpp 254712345678 254798765432_");
  }
  const _0x526c98 = Array.from(_0x56ee4e.entries()).slice(0, MAX_TARGETS);
  if (_0x526c98.length === 1) {
    const [_0x1c05b3, _0x4c30d4] = _0x526c98[0];
    const _0x107d6e = await fetchProfilePic(_0x1b3867, _0x4c30d4);
    if (!_0x107d6e.ok) {
      if (_0x107d6e.kind === "timeout") {
        return _0x481054("❌ Failed : To String Barrier");
      }
      if (_0x107d6e.kind === "no_pp") {
        return _0x481054("❌ *+" + _0x1c05b3 + "* has no profile picture or it's private.");
      }
      return _0x481054("❌ Failed to get profile picture: " + (_0x107d6e.message || "Unknown error"));
    }
    try {
      return await _0x1b3867.sendMessage(_0x12d3c5, {
        image: {
          url: _0x107d6e.url
        },
        caption: "🖼️ *Profile Photo Of @" + _0x1c05b3 + "*\n> *_DIFASI Is On Fire 🔥_*",
        mentions: [_0x4c30d4]
      }, {
        quoted: _0x429223
      });
    } catch (_0x1b4561) {
      return _0x481054("❌ Failed to send image: " + (_0x1b4561.message || "Unknown error"));
    }
  }
  let _0x37e5a6 = _0x2eca3f.groupMeta;
  if (_0x2eca3f.isGroup && !_0x37e5a6) {
    try {
      _0x37e5a6 = await _0x1b3867.groupMetadata(_0x12d3c5);
    } catch {}
  }
  const _0x3cf72b = _0x37e5a6?.participants || [];
  const _0x5d2dc7 = await Promise.all(_0x526c98.map(async ([_0x87dc52, _0x555af6]) => {
    const _0x1b5202 = _0x3cf72b.find(_0x6c8f5a => _0x6c8f5a.id === _0x555af6 || _0x6c8f5a.lid === _0x555af6 || _0x6c8f5a.phoneNumber === _0x555af6 || jidToNum(_0x6c8f5a.id) === _0x87dc52 || jidToNum(_0x6c8f5a.lid) === _0x87dc52 || jidToNum(_0x6c8f5a.phoneNumber) === _0x87dc52);
    let _0x3548fb = _0x1b5202 ? extractNumber(_0x1b5202) : null;
    if (!_0x3548fb && _0x1b3867.signalRepository?.lidMapping?.getPNForLID) {
      try {
        const _0x9fecbd = await _0x1b3867.signalRepository.lidMapping.getPNForLID(_0x555af6);
        if (_0x9fecbd) {
          _0x3548fb = jidToNum(_0x9fecbd);
        }
      } catch {}
    }
    if (!_0x3548fb && _0x555af6.endsWith("@s.whatsapp.net")) {
      _0x3548fb = jidToNum(_0x555af6);
    }
    const _0x2c321f = _0x3548fb || FALLBACK_NUMBER;
    return {
      num: _0x87dc52,
      targetJid: _0x555af6,
      finalNum: _0x2c321f,
      res: await fetchProfilePic(_0x1b3867, _0x555af6)
    };
  }));
  const _0x37317f = _0x5d2dc7.map(({
    finalNum: _0x49d45b,
    res: _0x1ad2a6
  }) => {
    const _0x4431ea = [{
      type: "url",
      text: "💬 Chat",
      url: "https://wa.me/" + _0x49d45b
    }, {
      type: "copy",
      text: "📋 Copy Number",
      copy: _0x49d45b
    }];
    if (!_0x1ad2a6.ok) {
      return {
        header: {
          title: _0x55d342 + " MULTI PROFILE",
          subtitle: describeFailure(_0x1ad2a6.kind, _0x1ad2a6.message)
        },
        text: "🖼️ *" + _0x55d342 + " MULTI PROFILE PICTURE FETCH*\n_" + describeFailure(_0x1ad2a6.kind, _0x1ad2a6.message) + "_",
        footer: "DIFASI BOT",
        buttons: _0x4431ea
      };
    }
    return {
      header: {
        title: "MULTI PROFILE PICTURE FETCH",
        subtitle: "Profile Picture",
        imageUrl: _0x1ad2a6.url
      },
      text: "🖼️ *" + _0x55d342 + " MULTI PROFILE PICTURE FETCH*\n> *_" + _0x55d342 + " Is On Fire 🔥_*",
      footer: "DIFASI BOT",
      buttons: _0x4431ea
    };
  });
  try {
    await sendCarousel({
      sock: _0x1b3867,
      jid: _0x12d3c5,
      msg: _0x429223
    }, {
      text: "🖼️ *Profile Photos* (" + _0x5d2dc7.length + ")\n_Swipe through →_",
      footer: "DIFASI BOT",
      cards: _0x37317f
    });
  } catch (_0x5b220d) {
    console.error("[getpp] carousel failed:", _0x5b220d);
    return _0x481054("❌ Failed to send carousel: " + (_0x5b220d.message || "Unknown error"));
  }
};