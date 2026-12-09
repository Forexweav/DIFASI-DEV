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
const normalizeJid = _0x17f318 => {
  if (!_0x17f318 || typeof _0x17f318 !== "string") {
    return "";
  }
  return _0x17f318.replace(/:[0-9]+@/, "@").trim();
};
const getParticipants = async (_0x674bd9, _0xd482a4) => {
  try {
    const _0x2f7fbd = await _0x674bd9.groupMetadata(_0xd482a4);
    return _0x2f7fbd?.participants || [];
  } catch (_0x5a80a9) {
    return [];
  }
};
const getAdminSet = _0x44c155 => {
  return new Set((_0x44c155 || []).filter(_0x434d6e => _0x434d6e?.admin).map(_0x220dcf => normalizeJid(_0x220dcf.id || _0x220dcf.jid)).filter(Boolean));
};
const warnOrKick = async (_0x15d433, _0xa3d6b3, _0x145058, _0x14dfaf, _0x317c6a) => {
  if (_0x317c6a === "delete") {
    return;
  }
  if (_0x317c6a === "kick") {
    try {
      await _0x15d433.groupParticipantsUpdate(_0xa3d6b3, [_0x145058], "remove");
    } catch (_0x47f22e) {}
    return;
  }
  if (_0x317c6a === "remove") {
    try {
      await _0x15d433.groupParticipantsUpdate(_0xa3d6b3, [_0x145058], "remove");
      await _0x15d433.sendMessage(_0xa3d6b3, {
        text: "🚫 @" + _0x14dfaf + " removed for tagging an admin.",
        mentions: [_0x145058]
      });
    } catch (_0x559bb8) {}
    return;
  }
  if (_0x317c6a === "warn") {
    const _0x4ac270 = addWarn(_0xa3d6b3, _0x14dfaf, "antitagadmin");
    if (_0x4ac270 >= 3) {
      resetWarns(_0xa3d6b3, _0x14dfaf);
      try {
        await _0x15d433.groupParticipantsUpdate(_0xa3d6b3, [_0x145058], "remove");
        await _0x15d433.sendMessage(_0xa3d6b3, {
          text: "🚨 @" + _0x14dfaf + " removed after *3 warnings!*",
          mentions: [_0x145058]
        });
      } catch (_0x145835) {}
    } else {
      try {
        await _0x15d433.sendMessage(_0xa3d6b3, {
          text: "⚠️ *Warning " + _0x4ac270 + "/3* — @" + _0x14dfaf + "\nDo not tag admins in this group.",
          mentions: [_0x145058]
        });
      } catch (_0x542e87) {}
    }
  }
};
module.exports = async _0x40e11d => {
  const {
    reply: _0x2154b1,
    sock: _0x5eccdf,
    jid: _0x3a8101,
    fromGroup: _0x384731,
    args: _0x20e388,
    isSudo: _0x13b392
  } = _0x40e11d;
  if (!_0x384731) {
    return _0x2154b1("❌ This command can only be used in groups!");
  }
  if (!_0x13b392) {
    return _0x2154b1("❌ Only sudo/owner can use this command!");
  }
  const _0x23316d = await isBotAdmin(_0x5eccdf, _0x3a8101);
  if (!_0x23316d) {
    return _0x2154b1("❌ *I need to be an admin first!*");
  }
  const _0x1dc8d9 = getGroupSettings(_0x3a8101);
  const _0x592bfd = parseEnforcerArgs(_0x20e388, _0x1dc8d9, "antitagadmin");
  if (_0x592bfd.error) {
    return _0x2154b1("📣 *ANTI TAG ADMIN*\n" + _0x592bfd.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x1dc8d9.antitagadmin ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x1dc8d9.antitagadminAction || "warn") + "\n_Example: .antitagadmin kick | .antitagadmin off_");
  }
  saveGroupSettings(_0x3a8101, {
    antitagadmin: _0x592bfd.enabled,
    antitagadminAction: _0x592bfd.action
  });
  await _0x2154b1("📣 *ANTI TAG ADMIN*\n" + _0x592bfd.replyText + "\n" + (_0x592bfd.enabled ? "_Tagging admins by non-admins will be " + (_0x592bfd.action === "warn" ? "warned (3 = kick)" : _0x592bfd.action === "delete" ? "silently deleted" : _0x592bfd.action === "kick" ? "silently kicked" : "deleted and user kicked") + "_\n" : "_Admins can now be tagged freely_\n"));
};
module.exports.enforce = async (_0x148b9d, _0x475448, _0xaa40e2, _0x55e87c, _0x2e8790 = {}) => {
  try {
    const _0x5ccac6 = await isBotAdmin(_0x148b9d, _0xaa40e2);
    if (!_0x5ccac6) {
      return;
    }
    const _0x3f5bf5 = getGroupSettings(_0xaa40e2);
    if (!_0x3f5bf5.antitagadmin) {
      return;
    }
    const _0x2af168 = await getParticipants(_0x148b9d, _0xaa40e2);
    if (!_0x2af168.length) {
      return;
    }
    const _0x1eddec = _0x2af168.map(_0x3e10f5 => normalizeJid(_0x3e10f5.id || _0x3e10f5.jid)).filter(Boolean);
    const _0x1a724b = getMentions(_0x475448, _0x2e8790.mentions || [], _0x1eddec);
    if (!_0x1a724b.length) {
      return;
    }
    const _0x5c50d0 = getAdminSet(_0x2af168);
    const _0x27471d = _0x1a724b.filter(_0x27f2ba => _0x5c50d0.has(normalizeJid(_0x27f2ba)));
    if (!_0x27471d.length) {
      return;
    }
    const _0x1566f3 = await isSenderAdmin(_0x148b9d, _0xaa40e2, _0x55e87c);
    if (_0x1566f3) {
      return;
    }
    try {
      await _0x148b9d.sendMessage(_0xaa40e2, {
        delete: _0x475448.key
      });
    } catch (_0xdaea2a) {
      return;
    }
    const _0x10cf6f = _0x3f5bf5.antitagadminAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x10cf6f)) {
      return;
    }
    const _0x2de248 = jidToNum(_0x55e87c);
    await warnOrKick(_0x148b9d, _0xaa40e2, _0x55e87c, _0x2de248, _0x10cf6f);
  } catch (_0x40a39a) {}
};