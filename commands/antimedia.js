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
const MEDIA_TYPES = ["imageMessage", "videoMessage", "audioMessage", "documentMessage", "stickerMessage"];
module.exports = async _0x50092a => {
  const {
    reply: _0x15b6a0,
    jid: _0x2d29b1,
    fromGroup: _0x3fb0ac,
    args: _0x26afdf,
    isSudo: _0x25cd8a,
    sock: _0x37ccc0
  } = _0x50092a;
  if (!_0x3fb0ac) {
    return _0x15b6a0("❌ This command can only be used in groups!");
  }
  if (!_0x25cd8a) {
    return _0x15b6a0("❌ Only sudo/owner can use this command!");
  }
  const _0x3ae40a = await isBotAdmin(_0x37ccc0, _0x2d29b1);
  if (!_0x3ae40a) {
    return _0x15b6a0("🎥 *ANTI MEDIA*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x47a949 = getGroupSettings(_0x2d29b1);
  const _0x436a69 = parseEnforcerArgs(_0x26afdf, _0x47a949, "antimedia");
  if (_0x436a69.error) {
    return _0x15b6a0("🎥 *ANTI MEDIA*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x436a69.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x47a949.antimedia ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x47a949.antimediaAction || "warn") + "\nℹ️ _View-once messages are exempt_\n_Example: .antimedia kick | .antimedia off_\n");
  }
  saveGroupSettings(_0x2d29b1, {
    antimedia: _0x436a69.enabled,
    antimediaAction: _0x436a69.action
  });
  await _0x15b6a0("🎥 *ANTI MEDIA*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x436a69.replyText + "\n" + (_0x436a69.enabled ? "_Media from non-admins will be " + (_0x436a69.action === "warn" ? "warned (3 = kick)" : _0x436a69.action === "delete" ? "silently deleted" : _0x436a69.action === "kick" ? "silently kicked" : "deleted and sender kicked") + "_\n_View-once is exempt_\n" : "_Media is now allowed_\n"));
};
module.exports.enforce = async (_0x3c01ef, _0x1d47f7, _0x44684a, _0xff562f) => {
  try {
    const _0x5de0fc = await isBotAdmin(_0x3c01ef, _0x44684a);
    if (!_0x5de0fc) {
      return;
    }
    const _0x118df1 = getGroupSettings(_0x44684a);
    if (!_0x118df1.antimedia) {
      return;
    }
    const _0x500a49 = Object.keys(_0x1d47f7.message || {})[0];
    if (!_0x500a49) {
      return;
    }
    if (_0x500a49 === "viewOnceMessage" || _0x500a49 === "viewOnceMessageV2" || _0x500a49 === "viewOnceMessageV2Extension") {
      return;
    }
    const _0x4e09da = _0x1d47f7.message?.[_0x500a49]?.message ? Object.keys(_0x1d47f7.message[_0x500a49].message)[0] : _0x500a49;
    if (!MEDIA_TYPES.includes(_0x4e09da) && !MEDIA_TYPES.includes(_0x500a49)) {
      return;
    }
    const _0x5d4433 = await isSenderAdmin(_0x3c01ef, _0x44684a, _0xff562f);
    if (_0x5d4433) {
      return;
    }
    const _0x41dc46 = _0x118df1.antimediaAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x41dc46)) {
      return;
    }
    const _0x213e25 = jidToNum(_0xff562f);
    await new Promise(_0x52307d => setTimeout(_0x52307d, 1000));
    try {
      await _0x3c01ef.sendMessage(_0x44684a, {
        delete: _0x1d47f7.key
      });
    } catch (_0x4d62c7) {
      return;
    }
    if (_0x41dc46 === "delete") {
      return;
    }
    if (_0x41dc46 === "kick") {
      try {
        await _0x3c01ef.groupParticipantsUpdate(_0x44684a, [_0xff562f], "remove");
      } catch (_0x2d2c20) {}
      return;
    }
    if (_0x41dc46 === "warn") {
      const _0x1185de = addWarn(_0x44684a, _0x213e25, "antimedia");
      if (_0x1185de >= 3) {
        resetWarns(_0x44684a, _0x213e25);
        try {
          await _0x3c01ef.groupParticipantsUpdate(_0x44684a, [_0xff562f], "remove");
          await _0x3c01ef.sendMessage(_0x44684a, {
            text: "🚨 @" + _0x213e25 + " removed after *3 warnings!*\nFor sending media",
            mentions: [_0xff562f]
          });
        } catch (_0x2e1014) {}
      } else {
        await _0x3c01ef.sendMessage(_0x44684a, {
          text: "⚠️ *Warning " + _0x1185de + "/3* — @" + _0x213e25 + "\n🖼️ _Media is not allowed in this group!_\n" + (_0x1185de === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0xff562f]
        });
      }
      return;
    }
    if (_0x41dc46 === "remove") {
      try {
        await _0x3c01ef.groupParticipantsUpdate(_0x44684a, [_0xff562f], "remove");
        await _0x3c01ef.sendMessage(_0x44684a, {
          text: "🚫 @" + _0x213e25 + " removed for sending media!",
          mentions: [_0xff562f]
        });
      } catch (_0x23f97b) {}
      return;
    }
  } catch (_0x51cb83) {}
};