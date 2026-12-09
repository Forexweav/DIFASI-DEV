'use strict';

const {
  isBotAdmin,
  isSenderAdmin,
  saveGroupSettings,
  getGroupSettings,
  addWarn,
  resetWarns,
  jidToNum
} = require("../lib/utils");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
const WA_GROUP_LINK_REGEX = /chat\.whatsapp\.com\/[A-Za-z0-9]+/i;
const WA_ME_GROUP_REGEX = /wa\.me\/[A-Za-z0-9]+/i;
const containsGroupLink = _0x305ad7 => {
  if (!_0x305ad7 || typeof _0x305ad7 !== "string") {
    return false;
  }
  return WA_GROUP_LINK_REGEX.test(_0x305ad7) || WA_ME_GROUP_REGEX.test(_0x305ad7);
};
module.exports = async _0x37641f => {
  const {
    reply: _0x15eba1,
    jid: _0x3468f5,
    fromGroup: _0x984059,
    args: _0x54cd38,
    isSudo: _0x4bb2b2,
    sock: _0x37fad6
  } = _0x37641f;
  if (!_0x984059) {
    return _0x15eba1("❌ This command can only be used in groups!");
  }
  if (!_0x4bb2b2) {
    return _0x15eba1("❌ Only sudo/owner can use this command!");
  }
  const _0x315414 = await isBotAdmin(_0x37fad6, _0x3468f5);
  if (!_0x315414) {
    return _0x15eba1("🚫 *ANTI GROUP LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x220748 = getGroupSettings(_0x3468f5);
  const _0x57ed61 = parseEnforcerArgs(_0x54cd38, _0x220748, "antilinkgc");
  if (_0x57ed61.error) {
    return _0x15eba1("🚫 *ANTI GROUP LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x57ed61.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x220748.antilinkgc ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x220748.antilinkgcAction || "warn") + "\n_Example: .antilinkgc kick | .antilinkgc off_\n");
  }
  saveGroupSettings(_0x3468f5, {
    antilinkgc: _0x57ed61.enabled,
    antilinkgcAction: _0x57ed61.action
  });
  await _0x15eba1("🚫 *ANTI GROUP LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x57ed61.replyText + "\n" + (_0x57ed61.enabled ? "_WhatsApp group links sent by non-admins will be " + (_0x57ed61.action === "warn" ? "warned (3 = kick)" : _0x57ed61.action === "delete" ? "silently deleted" : _0x57ed61.action === "kick" ? "silently kicked" : "deleted + user kicked") + "_\n" : "_WhatsApp group links are now allowed_\n"));
};
module.exports.enforce = async (_0x1bfcc7, _0x150be5, _0xd8ab90, _0x4ad8af) => {
  try {
    const _0x361b72 = await isBotAdmin(_0x1bfcc7, _0xd8ab90);
    if (!_0x361b72) {
      return;
    }
    const _0x418594 = getGroupSettings(_0xd8ab90);
    if (!_0x418594.antilinkgc) {
      return;
    }
    const _0x1294f2 = _0x150be5.message?.conversation || _0x150be5.message?.extendedTextMessage?.text || _0x150be5.message?.imageMessage?.caption || _0x150be5.message?.videoMessage?.caption || _0x150be5.message?.documentMessage?.caption || _0x150be5.message?.buttonsResponseMessage?.selectedButtonId || "";
    if (!containsGroupLink(_0x1294f2)) {
      return;
    }
    const _0x4c2c00 = await isSenderAdmin(_0x1bfcc7, _0xd8ab90, _0x4ad8af);
    if (_0x4c2c00) {
      return;
    }
    const _0x1c3d5d = _0x418594.antilinkgcAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x1c3d5d)) {
      return;
    }
    const _0x103181 = jidToNum(_0x4ad8af);
    await new Promise(_0x288a9f => setTimeout(_0x288a9f, 1000));
    try {
      await _0x1bfcc7.sendMessage(_0xd8ab90, {
        delete: _0x150be5.key
      });
    } catch (_0x39a986) {
      return;
    }
    if (_0x1c3d5d === "delete") {
      return;
    }
    if (_0x1c3d5d === "kick") {
      try {
        await _0x1bfcc7.groupParticipantsUpdate(_0xd8ab90, [_0x4ad8af], "remove");
      } catch (_0xffb657) {}
      return;
    }
    if (_0x1c3d5d === "warn") {
      const _0x4b7bb6 = addWarn(_0xd8ab90, _0x103181, "antilinkgc");
      if (_0x4b7bb6 >= 3) {
        resetWarns(_0xd8ab90, _0x103181);
        try {
          await _0x1bfcc7.groupParticipantsUpdate(_0xd8ab90, [_0x4ad8af], "remove");
          await _0x1bfcc7.sendMessage(_0xd8ab90, {
            text: "🚨 @" + _0x103181 + " removed after *3 warnings!*\nFor sending WhatsApp group links here",
            mentions: [_0x4ad8af]
          });
        } catch (_0x33e4cb) {}
      } else {
        await _0x1bfcc7.sendMessage(_0xd8ab90, {
          text: "⚠️ *Warning " + _0x4b7bb6 + "/3* — @" + _0x103181 + "\n🚫 _WhatsApp group links are not allowed in this group!_\n" + (_0x4b7bb6 === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0x4ad8af]
        });
      }
      return;
    }
    if (_0x1c3d5d === "remove") {
      try {
        await _0x1bfcc7.groupParticipantsUpdate(_0xd8ab90, [_0x4ad8af], "remove");
        await _0x1bfcc7.sendMessage(_0xd8ab90, {
          text: "🚫 @" + _0x103181 + " removed for sending a WhatsApp group link!",
          mentions: [_0x4ad8af]
        });
      } catch (_0x23640b) {}
      return;
    }
  } catch (_0x9cf4a) {}
};