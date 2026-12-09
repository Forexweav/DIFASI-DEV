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
const isContactMessage = _0x46f93a => {
  if (!_0x46f93a?.message) {
    return false;
  }
  const _0x3d3672 = _0x46f93a.message;
  return Boolean(_0x3d3672.contactMessage || _0x3d3672.contactsArrayMessage);
};
module.exports = async _0xb3891f => {
  const {
    reply: _0x564e38,
    jid: _0x25065d,
    fromGroup: _0x13535d,
    args: _0x53378a,
    isSudo: _0x2033f3,
    sock: _0x5a96bf
  } = _0xb3891f;
  if (!_0x13535d) {
    return _0x564e38("❌ This command can only be used in groups!");
  }
  if (!_0x2033f3) {
    return _0x564e38("❌ Only sudo/owner can use this command!");
  }
  const _0x4d2b8c = await isBotAdmin(_0x5a96bf, _0x25065d);
  if (!_0x4d2b8c) {
    return _0x564e38("👤 *ANTI CONTACT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x333496 = getGroupSettings(_0x25065d);
  const _0x5b8dc5 = parseEnforcerArgs(_0x53378a, _0x333496, "anticontact");
  if (_0x5b8dc5.error) {
    return _0x564e38("👤 *ANTI CONTACT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5b8dc5.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x333496.anticontact ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x333496.anticontactAction || "warn") + "\n_Example: .anticontact kick | .anticontact off_\n");
  }
  saveGroupSettings(_0x25065d, {
    anticontact: _0x5b8dc5.enabled,
    anticontactAction: _0x5b8dc5.action
  });
  await _0x564e38("👤 *ANTI CONTACT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5b8dc5.replyText + "\n" + (_0x5b8dc5.enabled ? "_Contact cards sent by non-admins will be " + (_0x5b8dc5.action === "warn" ? "warned (3 = kick)" : _0x5b8dc5.action === "delete" ? "silently deleted" : _0x5b8dc5.action === "kick" ? "silently kicked" : "deleted + user kicked") + "_\n" : "_Contacts are now allowed_\n"));
};
module.exports.enforce = async (_0x10e349, _0x4f2601, _0xc12a83, _0x531adb) => {
  try {
    const _0x571814 = await isBotAdmin(_0x10e349, _0xc12a83);
    if (!_0x571814) {
      return;
    }
    const _0x414f8e = getGroupSettings(_0xc12a83);
    if (!_0x414f8e.anticontact) {
      return;
    }
    if (!isContactMessage(_0x4f2601)) {
      return;
    }
    const _0x357923 = await isSenderAdmin(_0x10e349, _0xc12a83, _0x531adb);
    if (_0x357923) {
      return;
    }
    const _0x5508dd = _0x414f8e.anticontactAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x5508dd)) {
      return;
    }
    const _0x363523 = jidToNum(_0x531adb);
    await new Promise(_0x3a2714 => setTimeout(_0x3a2714, 1000));
    try {
      await _0x10e349.sendMessage(_0xc12a83, {
        delete: _0x4f2601.key
      });
    } catch (_0xfba7ea) {
      return;
    }
    if (_0x5508dd === "delete") {
      return;
    }
    if (_0x5508dd === "kick") {
      try {
        await _0x10e349.groupParticipantsUpdate(_0xc12a83, [_0x531adb], "remove");
      } catch (_0xc29247) {}
      return;
    }
    if (_0x5508dd === "warn") {
      const _0x2f7cc2 = addWarn(_0xc12a83, _0x363523, "anticontact");
      if (_0x2f7cc2 >= 3) {
        resetWarns(_0xc12a83, _0x363523);
        try {
          await _0x10e349.groupParticipantsUpdate(_0xc12a83, [_0x531adb], "remove");
          await _0x10e349.sendMessage(_0xc12a83, {
            text: "🚨 @" + _0x363523 + " removed after *3 warnings!*\nFor sending contact cards here",
            mentions: [_0x531adb]
          });
        } catch (_0x489a59) {}
      } else {
        await _0x10e349.sendMessage(_0xc12a83, {
          text: "⚠️ *Warning " + _0x2f7cc2 + "/3* — @" + _0x363523 + "\n👤 _Contact cards are not allowed in this group!_\n" + (_0x2f7cc2 === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0x531adb]
        });
      }
      return;
    }
    if (_0x5508dd === "remove") {
      try {
        await _0x10e349.groupParticipantsUpdate(_0xc12a83, [_0x531adb], "remove");
        await _0x10e349.sendMessage(_0xc12a83, {
          text: "🚫 @" + _0x363523 + " removed for sending a contact card!",
          mentions: [_0x531adb]
        });
      } catch (_0xc351d) {}
      return;
    }
  } catch (_0x2834a4) {}
};