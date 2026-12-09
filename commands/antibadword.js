'use strict';

const {
  saveGroupSettings,
  getGroupSettings,
  isBotAdmin,
  isSenderAdmin,
  getWarnCount,
  setWarnCount,
  jidToNum,
  readData
} = require("../lib/utils");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
module.exports = async _0x577b91 => {
  const {
    reply: _0xbf958,
    jid: _0x3f5b8f,
    fromGroup: _0x126c13,
    args: _0x55aff6,
    isSudo: _0x1a6f3b,
    sock: _0x3155a1
  } = _0x577b91;
  if (!_0x126c13) {
    return _0xbf958("❌ This command can only be used in groups!");
  }
  if (!_0x1a6f3b) {
    return _0xbf958("❌ Only sudo/owner can use this command!");
  }
  const _0x44ec5d = await isBotAdmin(_0x3155a1, _0x3f5b8f);
  if (!_0x44ec5d) {
    return _0xbf958("🤬 *ANTI BAD WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x12efed = getGroupSettings(_0x3f5b8f);
  const _0x316b04 = parseEnforcerArgs(_0x55aff6, _0x12efed, "antibadword");
  if (_0x316b04.error) {
    return _0xbf958("🤬 *ANTI BAD WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x316b04.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x12efed.antibadword ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x12efed.antibadwordAction || "warn") + "\n💡 Add words with *.addbadword <word>*\n_Example: .antibadword kick | .antibadword off_\n");
  }
  saveGroupSettings(_0x3f5b8f, {
    antibadword: _0x316b04.enabled,
    antibadwordAction: _0x316b04.action
  });
  await _0xbf958("🤬 *ANTI BAD WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x316b04.replyText + "\n" + (_0x316b04.enabled ? "_Bad words from non-admins will be " + (_0x316b04.action === "warn" ? "deleted and warned" : _0x316b04.action === "delete" ? "deleted silently" : _0x316b04.action === "kick" ? "silently kicked" : "deleted and user removed") + "_\n" : "_Bad word filter disabled_\n"));
};
module.exports.enforce = async (_0x23d988, _0x144f49, _0xe29058, _0x22eded) => {
  try {
    const _0x5dd3a6 = await isBotAdmin(_0x23d988, _0xe29058);
    if (!_0x5dd3a6) {
      return;
    }
    const _0xcf998c = getGroupSettings(_0xe29058);
    if (!_0xcf998c.antibadword) {
      return;
    }
    const _0x23b1fe = (_0x144f49.message?.conversation || _0x144f49.message?.extendedTextMessage?.text || _0x144f49.message?.imageMessage?.caption || _0x144f49.message?.videoMessage?.caption || "").toLowerCase();
    if (!_0x23b1fe) {
      return;
    }
    const _0x5cd793 = readData("badwords.json") || [];
    const _0x4078d6 = getGroupSettings(_0xe29058);
    const _0x1fa85d = _0x4078d6.customBadWords || [];
    const _0xcaf8d8 = [...new Set([..._0x5cd793, ..._0x1fa85d])];
    const _0xac3f44 = _0xcaf8d8.find(_0x5d505a => typeof _0x5d505a === "string" && _0x5d505a.trim() && _0x23b1fe.includes(_0x5d505a.toLowerCase()));
    if (!_0xac3f44) {
      return;
    }
    const _0x14890e = await isSenderAdmin(_0x23d988, _0xe29058, _0x22eded);
    if (_0x14890e) {
      return;
    }
    const _0x412b2b = _0xcf998c.antibadwordAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x412b2b)) {
      return;
    }
    const _0x33e66e = jidToNum(_0x22eded);
    try {
      await _0x23d988.sendMessage(_0xe29058, {
        delete: _0x144f49.key
      });
    } catch (_0x4dc843) {}
    if (_0x412b2b === "delete") {
      return;
    }
    if (_0x412b2b === "kick") {
      try {
        await _0x23d988.groupParticipantsUpdate(_0xe29058, [_0x22eded], "remove");
      } catch (_0xfc167a) {}
      return;
    }
    if (_0x412b2b === "warn") {
      const _0x239e53 = getWarnCount(_0xe29058, _0x33e66e);
      const _0x2da182 = _0x239e53 + 1;
      setWarnCount(_0xe29058, _0x33e66e, _0x2da182);
      if (_0x2da182 >= 3) {
        try {
          await _0x23d988.groupParticipantsUpdate(_0xe29058, [_0x22eded], "remove");
          await _0x23d988.sendMessage(_0xe29058, {
            text: "🚨 @" + _0x33e66e + " removed after *3 warnings!*\nFor using bad language",
            mentions: [_0x22eded]
          });
        } catch (_0x3f04c0) {}
      } else {
        await _0x23d988.sendMessage(_0xe29058, {
          text: "⚠️ @" + _0x33e66e + " watch your language!\n🔢 *Warning " + _0x2da182 + "/3*",
          mentions: [_0x22eded]
        });
      }
      return;
    }
    if (_0x412b2b === "remove") {
      try {
        await _0x23d988.groupParticipantsUpdate(_0xe29058, [_0x22eded], "remove");
        await _0x23d988.sendMessage(_0xe29058, {
          text: "🚫 @" + _0x33e66e + " was removed for using bad language.",
          mentions: [_0x22eded]
        });
      } catch (_0x327f6e) {}
      return;
    }
  } catch (_0x429993) {}
};