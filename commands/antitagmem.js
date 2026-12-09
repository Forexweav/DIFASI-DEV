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
  extractMentions: getMentions
} = require("../lib/antitagHelper");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
const normalizeJid = _0x397fb7 => {
  if (!_0x397fb7 || typeof _0x397fb7 !== "string") {
    return "";
  }
  return _0x397fb7.replace(/:[0-9]+@/, "@").trim();
};
const getParticipants = async (_0x4620c2, _0x230ac8) => {
  try {
    const _0x4d821c = await _0x4620c2.groupMetadata(_0x230ac8);
    return _0x4d821c?.participants || [];
  } catch (_0x5e3b6f) {
    return [];
  }
};
const getMemberSets = _0x593622 => {
  const _0x13f208 = new Set();
  const _0x9cc6df = new Set();
  for (const _0x5efa14 of _0x593622 || []) {
    const _0x22c330 = normalizeJid(_0x5efa14.id || _0x5efa14.jid);
    if (!_0x22c330) {
      continue;
    }
    _0x13f208.add(_0x22c330);
    if (_0x5efa14.admin) {
      _0x9cc6df.add(_0x22c330);
    }
  }
  return {
    memberSet: _0x13f208,
    adminSet: _0x9cc6df
  };
};
const punish = async (_0x2ee3c7, _0x2c6914, _0x10549c, _0x3f0c8e, _0x202bec) => {
  if (_0x202bec === "delete") {
    return;
  }
  if (_0x202bec === "kick") {
    try {
      await _0x2ee3c7.groupParticipantsUpdate(_0x2c6914, [_0x10549c], "remove");
    } catch (_0x1255e3) {}
    return;
  }
  if (_0x202bec === "remove") {
    try {
      await _0x2ee3c7.groupParticipantsUpdate(_0x2c6914, [_0x10549c], "remove");
      await _0x2ee3c7.sendMessage(_0x2c6914, {
        text: "🚫 @" + _0x3f0c8e + " removed for tagging a member.",
        mentions: [_0x10549c]
      });
    } catch (_0x4a2a27) {}
    return;
  }
  if (_0x202bec === "warn") {
    const _0x648658 = addWarn(_0x2c6914, _0x3f0c8e, "antitagmem");
    if (_0x648658 >= 3) {
      resetWarns(_0x2c6914, _0x3f0c8e);
      try {
        await _0x2ee3c7.groupParticipantsUpdate(_0x2c6914, [_0x10549c], "remove");
        await _0x2ee3c7.sendMessage(_0x2c6914, {
          text: "🚨 @" + _0x3f0c8e + " removed after *3 warnings!*",
          mentions: [_0x10549c]
        });
      } catch (_0x2a3787) {}
    } else {
      try {
        await _0x2ee3c7.sendMessage(_0x2c6914, {
          text: "⚠️ *Warning " + _0x648658 + "/3* — @" + _0x3f0c8e + "\nDo not tag members in this group.",
          mentions: [_0x10549c]
        });
      } catch (_0x388da9) {}
    }
  }
};
module.exports = async _0x55dd51 => {
  const {
    reply: _0x421623,
    sock: _0x1bd947,
    jid: _0x5326ba,
    fromGroup: _0x5acb63,
    args: _0x75f6dc,
    isSudo: _0x4d96f0
  } = _0x55dd51;
  if (!_0x5acb63) {
    return _0x421623("❌ This command can only be used in groups!");
  }
  if (!_0x4d96f0) {
    return _0x421623("❌ Only sudo/owner can use this command!");
  }
  const _0x296ed4 = await isBotAdmin(_0x1bd947, _0x5326ba);
  if (!_0x296ed4) {
    return _0x421623("❌ *I need to be an admin first!*");
  }
  const _0x596ff5 = getGroupSettings(_0x5326ba);
  const _0x45ca10 = parseEnforcerArgs(_0x75f6dc, _0x596ff5, "antitagmem");
  if (_0x45ca10.error) {
    return _0x421623("📣 *ANTI TAG MEMBER*\n" + _0x45ca10.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x596ff5.antitagmem ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x596ff5.antitagmemAction || "warn") + "\n_Example: .antitagmem kick | .antitagmem off_");
  }
  saveGroupSettings(_0x5326ba, {
    antitagmem: _0x45ca10.enabled,
    antitagmemAction: _0x45ca10.action
  });
  await _0x421623("📣 *ANTI TAG MEMBER*\n" + _0x45ca10.replyText + "\n" + (_0x45ca10.enabled ? "_Tagging members by non-admins will be " + (_0x45ca10.action === "warn" ? "warned (3 = kick)" : _0x45ca10.action === "delete" ? "silently deleted" : _0x45ca10.action === "kick" ? "silently kicked" : "deleted and user kicked") + "_\n" : "_Members are now free to be tagged_\n"));
};
module.exports.enforce = async (_0x34799b, _0x1821d2, _0x36582f, _0x5c9e5f, _0x16b98c = {}) => {
  try {
    const _0x1cbc60 = await isBotAdmin(_0x34799b, _0x36582f);
    if (!_0x1cbc60) {
      return;
    }
    const _0xdf9f0 = getGroupSettings(_0x36582f);
    if (!_0xdf9f0.antitagmem) {
      return;
    }
    const _0x54bce8 = await getParticipants(_0x34799b, _0x36582f);
    if (!_0x54bce8.length) {
      return;
    }
    const _0x15dc4c = _0x54bce8.map(_0x29dcb6 => normalizeJid(_0x29dcb6.id || _0x29dcb6.jid)).filter(Boolean);
    const _0x4f2807 = getMentions(_0x1821d2, _0x16b98c.mentions || [], _0x15dc4c);
    if (!_0x4f2807.length) {
      return;
    }
    const {
      memberSet: _0x63d06d,
      adminSet: _0x21adb7
    } = getMemberSets(_0x54bce8);
    const _0x1ab5c2 = _0x4f2807.filter(_0x3570db => {
      const _0xbe5e9b = normalizeJid(_0x3570db);
      return _0x63d06d.has(_0xbe5e9b) && !_0x21adb7.has(_0xbe5e9b);
    });
    if (!_0x1ab5c2.length) {
      return;
    }
    const _0x3800f7 = await isSenderAdmin(_0x34799b, _0x36582f, _0x5c9e5f);
    if (_0x3800f7) {
      return;
    }
    try {
      await _0x34799b.sendMessage(_0x36582f, {
        delete: _0x1821d2.key
      });
    } catch (_0x521959) {
      return;
    }
    const _0x5f1631 = _0xdf9f0.antitagmemAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x5f1631)) {
      return;
    }
    const _0x426795 = jidToNum(_0x5c9e5f);
    await punish(_0x34799b, _0x36582f, _0x5c9e5f, _0x426795, _0x5f1631);
  } catch (_0x54af68) {}
};