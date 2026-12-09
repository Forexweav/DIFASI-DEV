'use strict';

const {
  isBotAdmin,
  isSenderAdmin,
  getGroupSettings,
  saveGroupSettings,
  addWarn,
  resetWarns,
  jidToNum
} = require("../lib/utils");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
const getNewsletterJidFromMsg = _0x32db39 => {
  if (!_0x32db39?.message) {
    return null;
  }
  const _0x1b31ad = _0x32db39.message.extendedTextMessage?.contextInfo || _0x32db39.message.imageMessage?.contextInfo || _0x32db39.message.videoMessage?.contextInfo || _0x32db39.message.audioMessage?.contextInfo || _0x32db39.message.documentMessage?.contextInfo;
  return _0x1b31ad?.forwardedNewsletterMessageInfo?.newsletterJid || null;
};
const extractJidFromArg = _0x1efe8b => {
  if (/^\d+@newsletter$/.test(_0x1efe8b)) {
    return _0x1efe8b;
  }
  const _0x4ce8d0 = _0x1efe8b.match(/whatsapp\.com\/channel\/(\d+)/);
  if (_0x4ce8d0) {
    return _0x4ce8d0[1] + "@newsletter";
  } else {
    return null;
  }
};
const fetchChannelName = async (_0x5c736d, _0xc4d7b2) => {
  try {
    const _0x2d2efa = _0xc4d7b2.split("@")[0];
    const _0x5e9d51 = await _0x5c736d.newsletterMetadata("invite", _0x2d2efa);
    return _0x5e9d51?.name?.text || _0x5e9d51?.thread_metadata?.name?.text || null;
  } catch (_0x598b71) {
    return null;
  }
};
const normaliseWhitelist = _0x5a9ca5 => {
  if (!Array.isArray(_0x5a9ca5)) {
    return [];
  }
  return _0x5a9ca5.map(_0xb2eba2 => {
    if (typeof _0xb2eba2 === "string") {
      return {
        jid: _0xb2eba2,
        name: null
      };
    }
    if (_0xb2eba2 && typeof _0xb2eba2 === "object" && _0xb2eba2.jid) {
      return _0xb2eba2;
    }
    return null;
  }).filter(Boolean);
};
module.exports = async _0x3fd3af => {
  const {
    sock: _0x5a4e93,
    jid: _0x577a39,
    fromGroup: _0x1e2539,
    args: _0x51e339,
    isSudo: _0x1a8b57,
    reply: _0x2fce0b,
    msg: _0xf23793
  } = _0x3fd3af;
  if (!_0x1e2539) {
    return _0x2fce0b("❌ This command only works in groups.");
  }
  if (!_0x1a8b57) {
    return _0x2fce0b("❌ Only sudo/owner can use this command.");
  }
  const _0x460b01 = await isBotAdmin(_0x5a4e93, _0x577a39);
  if (!_0x460b01) {
    return _0x2fce0b("❌ *I need to be an admin first!*");
  }
  const _0x367b39 = _0x51e339[0]?.toLowerCase();
  const _0x54e423 = getGroupSettings(_0x577a39);
  const _0x29ac32 = normaliseWhitelist(_0x54e423.antichannelWhitelist || []);
  const _0x2ae56a = _0x54e423.antichannelAction || "delete";
  if (_0x367b39 === "ignore") {
    let _0x3fd722 = null;
    if (_0xf23793?.message?.extendedTextMessage?.contextInfo?.quotedMessage) {
      const _0xdb347e = _0xf23793.message.extendedTextMessage.contextInfo.quotedMessage;
      const _0x21473f = getNewsletterJidFromMsg({
        message: _0xdb347e
      });
      if (_0x21473f) {
        _0x3fd722 = _0x21473f;
      }
    }
    if (!_0x3fd722 && _0x51e339[1]) {
      _0x3fd722 = extractJidFromArg(_0x51e339.slice(1).join(" "));
    }
    if (!_0x3fd722) {
      return _0x2fce0b("❌ Please provide a channel JID / link, or reply to a channel‑forwarded message.");
    }
    const _0x7bc921 = _0x29ac32.find(_0x4d13dc => _0x4d13dc.jid === _0x3fd722);
    if (_0x7bc921) {
      return _0x2fce0b("⚠️ That channel is already whitelisted.");
    }
    const _0x522a1d = (await fetchChannelName(_0x5a4e93, _0x3fd722)) || _0x3fd722;
    _0x29ac32.push({
      jid: _0x3fd722,
      name: _0x522a1d
    });
    saveGroupSettings(_0x577a39, {
      antichannelWhitelist: _0x29ac32
    });
    return _0x2fce0b("✅ Whitelisted *" + _0x522a1d + "*");
  }
  if (_0x367b39 === "rem") {
    const _0x1dde15 = _0x51e339[1];
    if (!_0x1dde15) {
      return _0x2fce0b("❌ Provide a channel JID or link to remove.");
    }
    const _0xb332a3 = extractJidFromArg(_0x1dde15) || _0x1dde15;
    const _0x5113b8 = _0x29ac32.findIndex(_0x1aa206 => _0x1aa206.jid === _0xb332a3);
    if (_0x5113b8 === -1) {
      return _0x2fce0b("⚠️ That channel is not in the whitelist.");
    }
    const _0xeaac2e = _0x29ac32[_0x5113b8].name || _0x29ac32[_0x5113b8].jid;
    _0x29ac32.splice(_0x5113b8, 1);
    saveGroupSettings(_0x577a39, {
      antichannelWhitelist: _0x29ac32
    });
    return _0x2fce0b("✅ Removed *" + _0xeaac2e + "* from whitelist.");
  }
  if (_0x367b39 === "list") {
    if (_0x29ac32.length === 0) {
      return _0x2fce0b("📋 Whitelist is empty.");
    }
    const _0x2772b0 = _0x29ac32.map(_0x5ebb1a => "• *" + (_0x5ebb1a.name || _0x5ebb1a.jid) + "*\n  `" + _0x5ebb1a.jid + "`");
    return _0x2fce0b("📋 *Whitelisted Channels:*\n\n" + _0x2772b0.join("\n"));
  }
  if (_0x367b39 === "clear") {
    saveGroupSettings(_0x577a39, {
      antichannelWhitelist: []
    });
    return _0x2fce0b("✅ Whitelist cleared.");
  }
  const _0x5ae5c9 = parseEnforcerArgs(_0x51e339, _0x54e423, "antichannel");
  if (_0x5ae5c9.error) {
    return _0x2fce0b("📢 *ANTI-CHANNEL*\n\n" + _0x5ae5c9.replyText + "\n\n*Actions:*\n• `delete` — Silent delete\n• `warn`   — Delete + warn (3 = kick)\n• `kick`   — Delete + silent kick\n• `remove` — Delete + kick + reason\n\n━━━━━━━━━━━━━━━━━━━━\n" + ("📍 *Status:* " + (_0x54e423.antichannel ? "✅ ON" : "❌ OFF") + "\n") + ("⚙️ *Action:* `" + _0x2ae56a + "`\n\n") + "*Whitelist commands:*\n• `.antichannel ignore <jid/link/reply>`\n• `.antichannel rem <jid>`\n• `.antichannel list`\n• `.antichannel clear`\n_Example: .antichannel kick | .antichannel off_");
  }
  saveGroupSettings(_0x577a39, {
    antichannel: _0x5ae5c9.enabled,
    antichannelAction: _0x5ae5c9.action
  });
  await _0x2fce0b("📢 *ANTI-CHANNEL* " + (_0x5ae5c9.enabled ? "✅ ENABLED" : "❌ DISABLED") + "\n" + ("⚙️ Action: *" + _0x5ae5c9.action.toUpperCase() + "*"));
};
module.exports.enforce = async (_0x937e47, _0x30df59, _0x3038d5, _0x537c10) => {
  try {
    if (!_0x3038d5?.endsWith("@g.us")) {
      return;
    }
    const _0x968630 = getGroupSettings(_0x3038d5);
    if (!_0x968630.antichannel) {
      return;
    }
    const _0x349577 = getNewsletterJidFromMsg(_0x30df59);
    if (!_0x349577) {
      return;
    }
    const _0x17715a = normaliseWhitelist(_0x968630.antichannelWhitelist || []);
    if (_0x17715a.some(_0x23172f => _0x23172f.jid === _0x349577)) {
      return;
    }
    const _0xe8b2aa = jidToNum(_0x537c10);
    if (!_0xe8b2aa) {
      return;
    }
    const _0x3efdd5 = await isSenderAdmin(_0x937e47, _0x3038d5, _0x537c10);
    if (_0x3efdd5) {
      return;
    }
    const _0x5524dd = await isBotAdmin(_0x937e47, _0x3038d5);
    if (!_0x5524dd) {
      return;
    }
    const _0x1cd8d9 = _0x968630.antichannelAction || "delete";
    const _0x469ca6 = _0x537c10.endsWith("@lid") ? _0x537c10 : _0xe8b2aa + "@s.whatsapp.net";
    try {
      await _0x937e47.sendMessage(_0x3038d5, {
        delete: _0x30df59.key
      });
    } catch (_0x3224ad) {}
    if (_0x1cd8d9 === "delete") {} else if (_0x1cd8d9 === "warn") {
      const _0x4fac60 = addWarn(_0x3038d5, _0xe8b2aa, "antichannel");
      if (_0x4fac60 >= 3) {
        resetWarns(_0x3038d5, _0xe8b2aa);
        await _0x937e47.groupParticipantsUpdate(_0x3038d5, [_0x469ca6], "remove");
        await _0x937e47.sendMessage(_0x3038d5, {
          text: "🚨 @" + _0xe8b2aa + " removed after 3 warnings for channel forwards.",
          mentions: [_0x469ca6]
        });
      } else {
        await _0x937e47.sendMessage(_0x3038d5, {
          text: "⚠️ *Warning " + _0x4fac60 + "/3* — @" + _0xe8b2aa + "\nChannel forwards are not allowed!" + (_0x4fac60 === 2 ? "\n\n🚨 One more = removal!" : ""),
          mentions: [_0x469ca6]
        });
      }
    } else if (_0x1cd8d9 === "kick") {
      await _0x937e47.groupParticipantsUpdate(_0x3038d5, [_0x469ca6], "remove");
    } else if (_0x1cd8d9 === "remove") {
      await _0x937e47.groupParticipantsUpdate(_0x3038d5, [_0x469ca6], "remove");
      await _0x937e47.sendMessage(_0x3038d5, {
        text: "🚫 @" + _0xe8b2aa + " has been removed for forwarding a channel post.",
        mentions: [_0x469ca6]
      });
    }
  } catch (_0x526ff8) {}
};