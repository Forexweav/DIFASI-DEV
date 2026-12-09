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
  parseEnforcerArgs
} = require("../functions/enforce");
const processedMessages = new Set();
module.exports = async _0x48e793 => {
  const {
    reply: _0x248b8c,
    sock: _0x2734ab,
    jid: _0x5ec6d6,
    fromGroup: _0x215425,
    args: _0x37fb26,
    isSudo: _0x3349fc
  } = _0x48e793;
  if (!_0x215425) {
    return _0x248b8c("❌ This command can only be used in groups!");
  }
  if (!_0x3349fc) {
    return _0x248b8c("❌ Only sudo/owner can use this command!");
  }
  const _0x1b9c25 = await isBotAdmin(_0x2734ab, _0x5ec6d6);
  if (!_0x1b9c25) {
    return _0x248b8c("❌ *I need to be an admin first!*");
  }
  const _0x4232a7 = getGroupSettings(_0x5ec6d6);
  const _0x58cb51 = parseEnforcerArgs(_0x37fb26, _0x4232a7, "antigroupmention");
  if (_0x58cb51.error) {
    return _0x248b8c("📢 *ANTI GROUP MENTION*\n\n" + _0x58cb51.replyText + "\n\n*Actions:*\n• `warn`   — Warn user (3 warnings = kick)\n• `remove` — Kick + send message\n• `kick`   — Kick silently (no message) 🗿\n• `delete` — Just delete message\n\n━━━━━━━━━━━━━━━━━━━━\n📍 *Status:* " + (_0x4232a7.antigroupmention ? "✅ ON" : "❌ OFF") + "\n⚙️ *Action:* `" + (_0x4232a7.antigroupmentionAction || "warn") + "`\n\n_Example: .antigroupmention kick | .antigroupmention off_");
  }
  saveGroupSettings(_0x5ec6d6, {
    antigroupmention: _0x58cb51.enabled,
    antigroupmentionAction: _0x58cb51.action
  });
  await _0x248b8c("📢 *ANTI GROUP MENTION*\n\n" + (_0x58cb51.enabled ? "✅ *ENABLED*\n⚙️ Action: *" + _0x58cb51.action.toUpperCase() + "*" : "❌ *DISABLED*"));
};
const resolveSender = async (_0x37ee34, _0x5a74a3, _0x3f7e92) => {
  if (!_0x5a74a3?.endsWith("@lid")) {
    return _0x5a74a3;
  }
  try {
    const _0x458ba7 = await _0x37ee34.groupMetadata(_0x3f7e92);
    const _0x5ef647 = _0x458ba7.participants.find(_0x1c239c => _0x1c239c.lid === _0x5a74a3 || _0x1c239c.id === _0x5a74a3);
    return _0x5ef647?.id || _0x5a74a3;
  } catch (_0x1f67b6) {
    return _0x5a74a3;
  }
};
const detectGroupMention = _0x384e70 => {
  try {
    const _0x8d817f = _0x384e70?.message;
    if (!_0x8d817f) {
      return false;
    }
    if (_0x8d817f.statusMentionMessage) {
      return true;
    }
    const _0x247a38 = _0x8d817f.extendedTextMessage?.contextInfo || _0x8d817f.imageMessage?.contextInfo || _0x8d817f.videoMessage?.contextInfo || _0x8d817f.documentMessage?.contextInfo || _0x8d817f.audioMessage?.contextInfo || _0x8d817f.stickerMessage?.contextInfo || _0x8d817f.reactionMessage?.contextInfo || _0x8d817f.buttonsMessage?.contextInfo || _0x8d817f.listMessage?.contextInfo;
    if (_0x247a38?.statusJidList?.length > 0) {
      return true;
    }
    const _0x14d4ac = _0x8d817f.viewOnceMessage?.message || _0x8d817f.viewOnceMessageV2?.message || _0x8d817f.viewOnceMessageV2Extension?.message;
    if (_0x14d4ac) {
      const _0x263ff0 = _0x14d4ac.imageMessage?.contextInfo || _0x14d4ac.videoMessage?.contextInfo || _0x14d4ac.extendedTextMessage?.contextInfo;
      if (_0x263ff0?.statusJidList?.length > 0) {
        return true;
      }
      if (_0x263ff0?.statusMentionMessage) {
        return true;
      }
      if (_0x14d4ac.statusMentionMessage) {
        return true;
      }
    }
    const _0x360461 = _0x8d817f.extendedTextMessage?.contextInfo;
    if (_0x360461?.remoteJid === "status@broadcast") {
      return true;
    }
    if (_0x247a38?.forwardedNewsletterMessageInfo?.newsletterJid || _0x360461?.forwardedNewsletterMessageInfo?.newsletterJid) {
      return true;
    }
    const _0x43fb71 = JSON.stringify(_0x8d817f).toLowerCase();
    if (_0x43fb71.includes("statusjidlist") || _0x43fb71.includes("statusmentionmessage") || _0x43fb71.includes("status@broadcast")) {
      return true;
    }
    return false;
  } catch (_0x43050c) {
    return false;
  }
};
const isForwardedOrReplied = _0x3e53a0 => {
  try {
    const _0x3d19dd = _0x3e53a0?.message;
    if (!_0x3d19dd) {
      return false;
    }
    const _0x46d2ac = _0x3d19dd.extendedTextMessage?.contextInfo || _0x3d19dd.imageMessage?.contextInfo || _0x3d19dd.videoMessage?.contextInfo || _0x3d19dd.documentMessage?.contextInfo || _0x3d19dd.audioMessage?.contextInfo;
    if (_0x46d2ac?.stanzaId && _0x46d2ac?.participant) {
      return true;
    }
    if (_0x46d2ac?.isForwarded && _0x46d2ac?.forwardingScore > 0) {
      return true;
    }
    return false;
  } catch (_0x1cff2d) {
    return false;
  }
};
const deleteMessage = async (_0x3eb86d, _0x438403, _0x1a912a, _0x1250bc) => {
  try {
    if (!_0x1a912a?.key?.id || !_0x438403) {
      return false;
    }
    await _0x3eb86d.sendMessage(_0x438403, {
      delete: {
        remoteJid: _0x438403,
        fromMe: false,
        id: _0x1a912a.key.id,
        participant: _0x1250bc
      }
    });
    return true;
  } catch (_0x49fb36) {
    return false;
  }
};
const kickUser = async (_0x416a1f, _0x598304, _0x3edfec) => {
  try {
    if (!_0x3edfec || !_0x598304) {
      return false;
    }
    await _0x416a1f.groupParticipantsUpdate(_0x598304, [_0x3edfec], "remove");
    return true;
  } catch (_0x20e549) {
    return false;
  }
};
const sendPunishmentMessage = async (_0x5da608, _0xd346e3, _0x38e00d, _0x5dc23d) => {
  try {
    if (!_0x38e00d || typeof _0x38e00d !== "string" || _0x38e00d.trim() === "") {
      return false;
    }
    if (!_0xd346e3 || !_0x5dc23d) {
      return false;
    }
    await _0x5da608.sendMessage(_0xd346e3, {
      text: _0x38e00d,
      mentions: [_0x5dc23d]
    });
    return true;
  } catch (_0x52060d) {
    return false;
  }
};
module.exports.enforceCard = async (_0x234313, _0x456a02, _0x5887e2) => {
  try {
    const _0x4d0227 = getGroupSettings(_0x5887e2);
    if (!_0x4d0227.antigroupmention) {
      return;
    }
    if (!detectGroupMention(_0x456a02)) {
      return;
    }
    if (isForwardedOrReplied(_0x456a02)) {
      return;
    }
    const _0x3a81e9 = _0x456a02.key?.id;
    if (!_0x3a81e9 || processedMessages.has(_0x3a81e9)) {
      return;
    }
    processedMessages.add(_0x3a81e9);
    setTimeout(() => processedMessages.delete(_0x3a81e9), 60000);
    const _0x307bbc = _0x456a02.key.participant || _0x456a02.key.remoteJid;
    if (!_0x307bbc) {
      return;
    }
    const _0x2c437a = await resolveSender(_0x234313, _0x307bbc, _0x5887e2);
    const _0x432988 = await isBotAdmin(_0x234313, _0x5887e2);
    if (!_0x432988) {
      return;
    }
    const _0x281ec4 = await isSenderAdmin(_0x234313, _0x5887e2, _0x2c437a);
    if (_0x281ec4) {
      return;
    }
    const _0x1c7e0c = await deleteMessage(_0x234313, _0x5887e2, _0x456a02, _0x307bbc);
    if (!_0x1c7e0c) {
      return;
    }
    await new Promise(_0xfa07ba => setTimeout(_0xfa07ba, 600));
    const _0x27a4c0 = _0x4d0227.antigroupmentionAction || "warn";
    const _0x483d4b = jidToNum(_0x2c437a);
    const _0x92d175 = _0x2c437a.endsWith("@lid") ? _0x2c437a : _0x483d4b + "@s.whatsapp.net";
    if (_0x27a4c0 === "delete") {
      return;
    }
    if (_0x27a4c0 === "kick") {
      await kickUser(_0x234313, _0x5887e2, _0x92d175);
      return;
    }
    if (_0x27a4c0 === "remove") {
      const _0x5610aa = await kickUser(_0x234313, _0x5887e2, _0x92d175);
      if (_0x5610aa) {
        const _0x3d6cd4 = "🚫 @" + _0x483d4b + " has been removed!\nReason: Mentioned this group in status.";
        await sendPunishmentMessage(_0x234313, _0x5887e2, _0x3d6cd4, _0x92d175);
      }
      return;
    }
    if (_0x27a4c0 === "warn") {
      const _0x466b27 = addWarn(_0x5887e2, _0x483d4b, "antigroupmention");
      if (_0x466b27 >= 3) {
        resetWarns(_0x5887e2, _0x483d4b);
        const _0x5d5500 = await kickUser(_0x234313, _0x5887e2, _0x92d175);
        if (_0x5d5500) {
          const _0xd36b9 = "🚨 @" + _0x483d4b + " removed after 3 warnings!\nGroup status mentions are not allowed.";
          await sendPunishmentMessage(_0x234313, _0x5887e2, _0xd36b9, _0x92d175);
        }
      } else {
        const _0x14944f = "⚠️ *Warning " + _0x466b27 + "/3* — @" + _0x483d4b + "\nDo not mention this group in your status!" + (_0x466b27 === 2 ? "\n\n🚨 One more = removal!" : "");
        await sendPunishmentMessage(_0x234313, _0x5887e2, _0x14944f, _0x92d175);
      }
    }
  } catch (_0x32749f) {}
};