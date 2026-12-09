'use strict';

const {
  saveGroupSettings,
  getGroupSettings,
  isBotAdmin,
  isSenderAdmin,
  addWarn,
  resetWarns,
  jidToNum
} = require("../lib/utils");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
module.exports = async _0x58d8f6 => {
  const {
    reply: _0x418892,
    jid: _0x29ee76,
    fromGroup: _0x36bea8,
    args: _0x32cb22,
    isSudo: _0x59ef76,
    sock: _0x256346
  } = _0x58d8f6;
  if (!_0x36bea8) {
    return _0x418892("❌ This command can only be used in groups!");
  }
  if (!_0x59ef76) {
    return _0x418892("❌ Only sudo/owner can use this command!");
  }
  const _0x2bcb40 = await isBotAdmin(_0x256346, _0x29ee76);
  if (!_0x2bcb40) {
    return _0x418892("🎭 *ANTI STICKER*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x10891c = getGroupSettings(_0x29ee76);
  const _0x1041cf = parseEnforcerArgs(_0x32cb22, _0x10891c, "antisticker");
  if (_0x1041cf.error) {
    return _0x418892("🎭 *ANTI STICKER*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x1041cf.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x10891c.antisticker ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x10891c.antistickerAction || "warn") + "\n_Example: .antisticker kick | .antisticker off_\n");
  }
  saveGroupSettings(_0x29ee76, {
    antisticker: _0x1041cf.enabled,
    antistickerAction: _0x1041cf.action
  });
  await _0x418892("🎭 *ANTI STICKER*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x1041cf.replyText + "\n" + (_0x1041cf.enabled ? "_Stickers from non-admins will be " + (_0x1041cf.action === "warn" ? "warned (3 = kick)" : _0x1041cf.action === "delete" ? "silently deleted" : _0x1041cf.action === "kick" ? "silently kicked" : "deleted and sender kicked") + "_\n" : "_Stickers are now allowed_\n"));
};
module.exports.enforce = async (_0x580b7f, _0x3748e3, _0x16e87b, _0x1f5096) => {
  try {
    const _0x3bbdae = await isBotAdmin(_0x580b7f, _0x16e87b);
    if (!_0x3bbdae) {
      return;
    }
    const _0x89a94d = getGroupSettings(_0x16e87b);
    if (!_0x89a94d.antisticker) {
      return;
    }
    const _0x235936 = _0x3748e3.message || {};
    const _0x42aa0c = _0x235936.stickerMessage || _0x235936.viewOnceMessage?.message?.stickerMessage || _0x235936.viewOnceMessageV2?.message?.stickerMessage || _0x235936.viewOnceMessageV2Extension?.message?.stickerMessage;
    if (!_0x42aa0c) {
      return;
    }
    const _0x17b6d9 = await isSenderAdmin(_0x580b7f, _0x16e87b, _0x1f5096);
    if (_0x17b6d9) {
      return;
    }
    const _0x372a3c = _0x89a94d.antistickerAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x372a3c)) {
      return;
    }
    const _0x22d724 = jidToNum(_0x1f5096);
    await new Promise(_0x26fe48 => setTimeout(_0x26fe48, 1000));
    try {
      await _0x580b7f.sendMessage(_0x16e87b, {
        delete: _0x3748e3.key
      });
    } catch (_0x1ebf97) {
      return;
    }
    if (_0x372a3c === "delete") {
      return;
    }
    if (_0x372a3c === "kick") {
      try {
        await _0x580b7f.groupParticipantsUpdate(_0x16e87b, [_0x1f5096], "remove");
      } catch (_0x4905b3) {}
      return;
    }
    if (_0x372a3c === "warn") {
      const _0x4fe382 = addWarn(_0x16e87b, _0x22d724, "antisticker");
      if (_0x4fe382 >= 3) {
        resetWarns(_0x16e87b, _0x22d724);
        try {
          await _0x580b7f.groupParticipantsUpdate(_0x16e87b, [_0x1f5096], "remove");
          await _0x580b7f.sendMessage(_0x16e87b, {
            text: "🚨 @" + _0x22d724 + " removed after *3 warnings!*\nFor sending stickers",
            mentions: [_0x1f5096]
          });
        } catch (_0x3064ff) {}
      } else {
        await _0x580b7f.sendMessage(_0x16e87b, {
          text: "⚠️ *Warning " + _0x4fe382 + "/3* — @" + _0x22d724 + "\n🎭 _Stickers are not allowed in this group!_\n" + (_0x4fe382 === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0x1f5096]
        });
      }
      return;
    }
    if (_0x372a3c === "remove") {
      try {
        await _0x580b7f.groupParticipantsUpdate(_0x16e87b, [_0x1f5096], "remove");
        await _0x580b7f.sendMessage(_0x16e87b, {
          text: "🚫 @" + _0x22d724 + " removed for sending a sticker!",
          mentions: [_0x1f5096]
        });
      } catch (_0x11814b) {}
      return;
    }
  } catch (_0x2822d2) {}
};