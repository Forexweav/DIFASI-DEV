'use strict';

const {
  getGroupSettings,
  saveGroupSettings,
  addWarn,
  resetWarns,
  jidToNum,
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
const {
  generateWAMessageFromContent,
  proto
} = require("@whiskeysockets/baileys");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
const processedMessages = new Set();
module.exports = async _0x4c9f4d => {
  const {
    reply: _0x1d8e28,
    sock: _0x27b838,
    jid: _0x45bdc1,
    fromGroup: _0x5279ea,
    args: _0x4b7deb,
    isSudo: _0xd3af6c
  } = _0x4c9f4d;
  if (!_0x5279ea) {
    return _0x1d8e28("❌ This command can only be used in groups!");
  }
  if (!_0xd3af6c) {
    return _0x1d8e28("❌ Only sudo/owner can use this command!");
  }
  const _0x259ec8 = await isBotAdmin(_0x27b838, _0x45bdc1);
  if (!_0x259ec8) {
    return _0x1d8e28("❌ *I need to be an admin first!*");
  }
  const _0x36b2d0 = getGroupSettings(_0x45bdc1);
  const _0xc6730e = parseEnforcerArgs(_0x4b7deb, _0x36b2d0, "antigroupstatus");
  if (_0xc6730e.error) {
    return _0x1d8e28("📢 *ANTI GROUP STATUS*\n\n" + _0xc6730e.replyText + "\n\n*Actions:*\n• `warn` — Warn user (3 warnings = kick)\n• `remove` — Kick + send message\n• `kick` — Kick silently (no message) 🗿\n• `delete` — Just delete message\n\n━━━━━━━━━━━━━━━━━━━━\n📍 *Status:* " + (_0x36b2d0.antigroupstatus ? "✅ ON" : "❌ OFF") + "\n⚙️ *Action:* `" + (_0x36b2d0.antigroupstatusAction || "warn") + "`\n\n_Example: .antigroupstatus kick | .antigroupstatus off_");
  }
  saveGroupSettings(_0x45bdc1, {
    antigroupstatus: _0xc6730e.enabled,
    antigroupstatusAction: _0xc6730e.action
  });
  await _0x1d8e28("📢 *ANTI GROUP STATUS*\n\n" + (_0xc6730e.enabled ? "✅ *ENABLED*\n⚙️ Action: *" + _0xc6730e.action.toUpperCase() + "*" : "❌ *DISABLED*"));
};
async function revokeGroupStatus(_0x1c4d2a, _0x5ba104, _0x2d190b) {
  const _0x4fda44 = {
    remoteJid: _0x5ba104,
    id: _0x2d190b.key.id,
    fromMe: false,
    participant: _0x2d190b.key.participant || _0x2d190b.key.remoteJid
  };
  const _0x3a48ad = {
    protocolMessage: {
      key: _0x4fda44,
      type: proto.Message.ProtocolMessage.Type.REVOKE
    }
  };
  const _0x2ea56a = generateWAMessageFromContent(_0x5ba104, _0x3a48ad, {
    userJid: _0x1c4d2a.user?.id
  });
  await _0x1c4d2a.relayMessage(_0x5ba104, _0x2ea56a.message, {
    messageId: _0x2ea56a.key.id,
    additionalAttributes: {
      edit: "8"
    },
    additionalNodes: [{
      tag: "meta",
      attrs: {
        is_group_status: "true",
        origin: "group_status"
      }
    }]
  });
}
module.exports.enforce = async (_0x58439d, _0x4dad5e, _0x280ce6) => {
  try {
    if (!_0x280ce6?.endsWith("@g.us")) {
      return;
    }
    const _0x29c013 = getGroupSettings(_0x280ce6);
    if (!_0x29c013.antigroupstatus) {
      return;
    }
    const _0x11090e = _0x4dad5e.key?.id;
    if (!_0x11090e || processedMessages.has(_0x11090e)) {
      return;
    }
    processedMessages.add(_0x11090e);
    setTimeout(() => {
      processedMessages.delete(_0x11090e);
    }, 60000);
    if (!_0x4dad5e.message?.groupStatusMessageV2?.message) {
      return;
    }
    const _0x2724e4 = _0x4dad5e.key.participant || _0x4dad5e.key.remoteJid;
    if (!_0x2724e4) {
      return;
    }
    const _0x41ad30 = await isBotAdmin(_0x58439d, _0x280ce6);
    if (!_0x41ad30) {
      return;
    }
    const _0x5052e7 = await isSenderAdmin(_0x58439d, _0x280ce6, _0x2724e4);
    if (_0x5052e7) {
      return;
    }
    try {
      await revokeGroupStatus(_0x58439d, _0x280ce6, _0x4dad5e);
    } catch (_0x32d811) {
      console.error("[ANTIGROUPSTATUS REVOKE ERROR]", _0x32d811);
    }
    const _0x3f911e = _0x29c013.antigroupstatusAction || "warn";
    const _0x107607 = jidToNum(_0x2724e4);
    const _0x3f3543 = _0x2724e4.endsWith("@lid") ? _0x2724e4 : _0x107607 + "@s.whatsapp.net";
    if (_0x3f911e === "delete") {
      return;
    }
    if (_0x3f911e === "kick") {
      await _0x58439d.groupParticipantsUpdate(_0x280ce6, [_0x3f3543], "remove");
      return;
    }
    if (_0x3f911e === "remove") {
      await _0x58439d.groupParticipantsUpdate(_0x280ce6, [_0x3f3543], "remove");
      await _0x58439d.sendMessage(_0x280ce6, {
        text: "🚫 @" + _0x107607 + " has been removed!\nReason: Posted a status in this group.",
        mentions: [_0x3f3543]
      });
      return;
    }
    if (_0x3f911e === "warn") {
      const _0x595f22 = addWarn(_0x280ce6, _0x107607, "antigroupstatus");
      if (_0x595f22 >= 3) {
        resetWarns(_0x280ce6, _0x107607);
        await _0x58439d.groupParticipantsUpdate(_0x280ce6, [_0x3f3543], "remove");
        await _0x58439d.sendMessage(_0x280ce6, {
          text: "🚨 @" + _0x107607 + " removed after 3 warnings!\nDo not post statuses in this group.",
          mentions: [_0x3f3543]
        });
      } else {
        await _0x58439d.sendMessage(_0x280ce6, {
          text: "⚠️ *Warning " + _0x595f22 + "/3* — @" + _0x107607 + "\nPosting statuses here is not allowed!" + (_0x595f22 === 2 ? "\n\n🚨 One more = removal!" : ""),
          mentions: [_0x3f3543]
        });
      }
    }
  } catch (_0x5511f8) {
    console.error("[ANTIGROUPSTATUS ERROR]", _0x5511f8);
  }
};