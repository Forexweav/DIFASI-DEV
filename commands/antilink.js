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
const PROTOCOL_REGEX = /https?:\/\/[^\s]+|ftp:\/\/[^\s]+/i;
const WWW_REGEX = /www\.[a-z0-9-]+\.[a-z]{2,}[^\s]*/i;
const WA_REGEX = /chat\.whatsapp\.com\/[^\s]+/i;
const SHORTENER_REGEX = /\b(?:bit\.ly|t\.me|tinyurl\.com|goo\.gl|ow\.ly|buff\.ly|rb\.gy|is\.gd|short\.io|tiny\.cc|cutt\.ly|youtu\.be|vm\.tiktok\.com|instagram\.com|facebook\.com|fb\.com|twitter\.com|x\.com|telegram\.me|discord\.gg|discord\.com\/invite|linktr\.ee|wa\.me)\/[^\s]*/i;
const BARE_DOMAIN_REGEX = /\b[a-z0-9-]{2,}\.(com|net|org|io|co|app|dev|xyz|info|biz|gg|tv|me|ly|link|site|web|online|store|shop|live|news|media|tech|ai|cloud)(?:\/[^\s]*)?\b/i;
const containsLink = _0x29629d => {
  if (!_0x29629d || typeof _0x29629d !== "string") {
    return false;
  }
  return PROTOCOL_REGEX.test(_0x29629d) || WWW_REGEX.test(_0x29629d) || WA_REGEX.test(_0x29629d) || SHORTENER_REGEX.test(_0x29629d) || BARE_DOMAIN_REGEX.test(_0x29629d);
};
module.exports = async _0xaae73f => {
  const {
    reply: _0x31ec43,
    jid: _0x293686,
    fromGroup: _0x7acc08,
    args: _0x10da1a,
    isSudo: _0x3e5354,
    sock: _0x56687b
  } = _0xaae73f;
  if (!_0x7acc08) {
    return _0x31ec43("❌ This command can only be used in groups!");
  }
  if (!_0x3e5354) {
    return _0x31ec43("❌ Only sudo/owner can use this command!");
  }
  const _0x29b020 = await isBotAdmin(_0x56687b, _0x293686);
  if (!_0x29b020) {
    return _0x31ec43("🔗 *ANTI LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x7ad0ed = getGroupSettings(_0x293686);
  const _0x252193 = parseEnforcerArgs(_0x10da1a, _0x7ad0ed, "antilink");
  if (_0x252193.error) {
    return _0x31ec43("🔗 *ANTI LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x252193.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x7ad0ed.antilink ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x7ad0ed.antilinkAction || "warn") + "\n_Example: .antilink kick | .antilink off_\n");
  }
  saveGroupSettings(_0x293686, {
    antilink: _0x252193.enabled,
    antilinkAction: _0x252193.action
  });
  await _0x31ec43("🔗 *ANTI LINK*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x252193.replyText + "\n" + (_0x252193.enabled ? "_Links sent by non-admins will be " + (_0x252193.action === "warn" ? "warned (3 = kick)" : _0x252193.action === "delete" ? "silently deleted" : _0x252193.action === "kick" ? "silently kicked" : "deleted + user kicked") + "_\n" : "_Links are now allowed_\n"));
};
module.exports.enforce = async (_0x4424d5, _0x19af3a, _0x106de4, _0x37bd10) => {
  try {
    const _0x3dffad = await isBotAdmin(_0x4424d5, _0x106de4);
    if (!_0x3dffad) {
      return;
    }
    const _0xe04923 = getGroupSettings(_0x106de4);
    if (!_0xe04923.antilink) {
      return;
    }
    const _0x1733e7 = _0x19af3a.message?.conversation || _0x19af3a.message?.extendedTextMessage?.text || _0x19af3a.message?.imageMessage?.caption || _0x19af3a.message?.videoMessage?.caption || _0x19af3a.message?.documentMessage?.caption || _0x19af3a.message?.buttonsResponseMessage?.selectedButtonId || "";
    if (!containsLink(_0x1733e7)) {
      return;
    }
    const _0x4a41a7 = await isSenderAdmin(_0x4424d5, _0x106de4, _0x37bd10);
    if (_0x4a41a7) {
      return;
    }
    const _0x5ef65a = _0xe04923.antilinkAction || "warn";
    if (!["warn", "delete", "remove", "kick"].includes(_0x5ef65a)) {
      return;
    }
    const _0x52c5fd = jidToNum(_0x37bd10);
    await new Promise(_0x2c3db8 => setTimeout(_0x2c3db8, 1000));
    try {
      await _0x4424d5.sendMessage(_0x106de4, {
        delete: _0x19af3a.key
      });
    } catch (_0x35ba1a) {
      return;
    }
    if (_0x5ef65a === "delete") {
      return;
    }
    if (_0x5ef65a === "kick") {
      try {
        await _0x4424d5.groupParticipantsUpdate(_0x106de4, [_0x37bd10], "remove");
      } catch (_0x232f48) {}
      return;
    }
    if (_0x5ef65a === "warn") {
      const _0x584897 = addWarn(_0x106de4, _0x52c5fd, "antilink");
      if (_0x584897 >= 3) {
        resetWarns(_0x106de4, _0x52c5fd);
        try {
          await _0x4424d5.groupParticipantsUpdate(_0x106de4, [_0x37bd10], "remove");
          await _0x4424d5.sendMessage(_0x106de4, {
            text: "🚨 @" + _0x52c5fd + " removed after *3 warnings!*\nFor sending links here",
            mentions: [_0x37bd10]
          });
        } catch (_0x42dc4e) {}
      } else {
        await _0x4424d5.sendMessage(_0x106de4, {
          text: "⚠️ *Warning " + _0x584897 + "/3* — @" + _0x52c5fd + "\n🔗 _Links are not allowed in this group!_\n" + (_0x584897 === 2 ? "🚨 _One more = removal!_\n" : ""),
          mentions: [_0x37bd10]
        });
      }
      return;
    }
    if (_0x5ef65a === "remove") {
      try {
        await _0x4424d5.groupParticipantsUpdate(_0x106de4, [_0x37bd10], "remove");
        await _0x4424d5.sendMessage(_0x106de4, {
          text: "🚫 @" + _0x52c5fd + " removed for sending a link!",
          mentions: [_0x37bd10]
        });
      } catch (_0x5b125a) {}
      return;
    }
  } catch (_0x11700f) {}
};