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
const isForwardedMessage = _0x3e84d6 => {
  if (!_0x3e84d6?.message) {
    return false;
  }
  const _0x429ac7 = _0x3e84d6.message;
  for (const _0x271ab8 of Object.keys(_0x429ac7)) {
    const _0x5ef4e1 = _0x429ac7[_0x271ab8];
    if (_0x5ef4e1 && typeof _0x5ef4e1 === "object") {
      if (_0x5ef4e1.contextInfo?.isForwarded) {
        return true;
      }
      if (_0x5ef4e1.contextInfo?.forwardingScore > 0) {
        return true;
      }
    }
  }
  return false;
};
module.exports = async _0x554c52 => {
  const {
    reply: _0x3508c0,
    jid: _0x3beee0,
    fromGroup: _0x1b1ed5,
    args: _0x25a48d,
    isSudo: _0x3a6623,
    sock: _0x4b0ad1
  } = _0x554c52;
  if (!_0x1b1ed5) {
    return _0x3508c0("❌ This command can only be used in groups!");
  }
  if (!_0x3a6623) {
    return _0x3508c0("❌ Only sudo/owner can use this command!");
  }
  const _0x37a20f = await isBotAdmin(_0x4b0ad1, _0x3beee0);
  if (!_0x37a20f) {
    return _0x3508c0("🔁 *ANTI FORWARD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x5dc983 = getGroupSettings(_0x3beee0);
  const _0x2f92ff = parseEnforcerArgs(_0x25a48d, _0x5dc983, "antiforward");
  if (_0x2f92ff.error) {
    return _0x3508c0("🔁 *ANTI FORWARD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x2f92ff.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x5dc983.antiforward ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x5dc983.antiforwardAction || "warn") + "\n_Example: .antiforward kick | .antiforward off_\n");
  }
  saveGroupSettings(_0x3beee0, {
    antiforward: _0x2f92ff.enabled,
    antiforwardAction: _0x2f92ff.action
  });
  await _0x3508c0("🔁 *ANTI FORWARD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x2f92ff.replyText + "\n" + (_0x2f92ff.enabled ? "_Forwarded messages by non-admins will be " + (_0x2f92ff.action === "warn" ? "warned (3 = kick)" : _0x2f92ff.action === "delete" ? "silently deleted" : _0x2f92ff.action === "kick" ? "silently kicked" : "deleted + user kicked") + "_\n" : "_Forwarded messages are now allowed_\n"));
};
module.exports.enforce = async (_0x70dc37, _0x29e7cc, _0x2e34e7, _0x228ea5) => {
  try {
    const _0x247d2e = await isBotAdmin(_0x70dc37, _0x2e34e7);
    if (!_0x247d2e) {
      return;
    }
    const _0x1be84e = getGroupSettings(_0x2e34e7);
    if (!_0x1be84e.antiforward) {
      return;
    }
    if (!isForwardedMessage(_0x29e7cc)) {
      return;
    }
    const _0x4a1cb9 = await isSenderAdmin(_0x70dc37, _0x2e34e7, _0x228ea5);
    if (_0x4a1cb9) {
      return;
    }
    const _0x33d3fb = _0x1be84e.antiforwardAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x33d3fb)) {
      return;
    }
    const _0x4f033f = jidToNum(_0x228ea5);
    await new Promise(_0x382137 => setTimeout(_0x382137, 1000));
    try {
      await _0x70dc37.sendMessage(_0x2e34e7, {
        delete: _0x29e7cc.key
      });
    } catch (_0x49af01) {
      return;
    }
    if (_0x33d3fb === "delete") {
      return;
    }
    if (_0x33d3fb === "kick") {
      try {
        await _0x70dc37.groupParticipantsUpdate(_0x2e34e7, [_0x228ea5], "remove");
      } catch (_0xaf94b5) {}
      return;
    }
    if (_0x33d3fb === "warn") {
      const _0x560717 = addWarn(_0x2e34e7, _0x4f033f, "antiforward");
      if (_0x560717 >= 3) {
        resetWarns(_0x2e34e7, _0x4f033f);
        try {
          await _0x70dc37.groupParticipantsUpdate(_0x2e34e7, [_0x228ea5], "remove");
          await _0x70dc37.sendMessage(_0x2e34e7, {
            text: "🚨 @" + _0x4f033f + " removed after *3 warnings!*\nFor sending forwarded messages here",
            mentions: [_0x228ea5]
          });
        } catch (_0x5d5aee) {}
      } else {
        await _0x70dc37.sendMessage(_0x2e34e7, {
          text: "⚠️ *Warning " + _0x560717 + "/3* — @" + _0x4f033f + "\n🔁 _Forwarded messages are not allowed in this group!_\n" + (_0x560717 === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0x228ea5]
        });
      }
      return;
    }
    if (_0x33d3fb === "remove") {
      try {
        await _0x70dc37.groupParticipantsUpdate(_0x2e34e7, [_0x228ea5], "remove");
        await _0x70dc37.sendMessage(_0x2e34e7, {
          text: "🚫 @" + _0x4f033f + " removed for sending a forwarded message!",
          mentions: [_0x228ea5]
        });
      } catch (_0x43df0c) {}
      return;
    }
  } catch (_0x38b8c3) {}
};