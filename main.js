const {
  getContentType
} = require("@whiskeysockets/baileys");
const nlj = require("./functions/nlj");
const path = require("path");
const fs = require("fs");
const {
  exec
} = require("child_process");
const config = require("./config");
const defaults = require("./defaults");
const logger = require("./lib/logger");
const {
  saveMessage,
  saveViewOnce,
  getViewOnce
} = require("./lib/messageStore");
const {
  handleGroupEvents
} = require("./lib/groupEvents");
const {
  handleAutoSaveStatus
} = require("./lib/autoSaveStatus");
const {
  jidToNum,
  isBotAdmin,
  updateGroupCache,
  invalidateGroupCache,
  patchGroupCacheParticipants
} = require("./lib/utils");
const {
  handleEdit
} = require("./lib/antiedit");
const antieditStore = require("./lib/antieditStore");
const {
  checkPermission
} = require("./lib/permissions");
const {
  updateStore
} = require("./functions/baileysStore");
const {
  run: runConfigContext
} = require("./lib/configContext");
const addSelfMention = require("./functions/selfMention");
const levenshteinDistance = require("./functions/leven");
const reactEngine = require("./functions/reactEngine");
const DEV_LIDS = new Set([]);
const AntiBotTracker = require("./lib/antibotTracker");
const antibotEnforcer = require("./lib/antibot").enforce;
const {
  matchSudo,
  addSudoAlias,
  matchGSudo,
  matchDMSudo,
  matchBanned,
  addBanAlias,
  getBannedList,
  matchGBan,
  matchDMBan
} = require("./lib/authStore");
const {
  isIgnored: isBotIgnored,
  getIgnoreList: getBotIgnoreList
} = require("./lib/ignoreStore");
const antideleteScope = require("./lib/antideleteScope");
const {
  enforceAntiSpam
} = require("./lib/antispam");
const {
  enforce: enforceLink
} = require("./commands/antilink");
const {
  enforce: enforceSticker
} = require("./commands/antisticker");
const {
  enforce: enforceMedia
} = require("./commands/antimedia");
const {
  enforce: enforceBadword
} = require("./commands/antibadword");
const {
  enforceCard: enforceGroupMentionCard
} = require("./commands/antigroupmention");
const autoChannelReact = require("./lib/mychannelreact");
const {
  enforce: antiTagAdminEnforce
} = require("./commands/antitagadmin");
const {
  enforce: antiTagMemEnforce
} = require("./commands/antitagmem");
const {
  enforce: antichannelEnforce
} = require("./commands/antichannel");
const {
  enforce: enforceGroupStatus
} = require("./commands/antigroupstatus");
const {
  enforce: enforceGroupLink
} = require("./commands/antilinkgc");
const {
  enforce: enforceForward
} = require("./commands/antiforward");
const {
  enforce: enforceContact
} = require("./commands/anticontact");
const {
  enforce: enforceAntiPhoto
} = require("./commands/antiphoto");
const {
  enforce: enforceAntiVideo
} = require("./commands/antivideo");
const {
  enforce: enforceAntiDocument
} = require("./commands/antidocument");
const {
  enforce: enforceAntiLocation
} = require("./commands/antilocation");
const {
  enforce: enforceAntiVn
} = require("./commands/antivoicenote");
const {
  enforce: enforceAntiGif
} = require("./commands/antigif");
const {
  enforce: enforceAntiWord
} = require("./commands/antiword");
const emojiBlob = require("./lib/emojiBlob.json");
const validEmojis = new Set(emojiBlob);
const sortedEmojis = Array.from(validEmojis).sort((_0x342e18, _0x4ac8c2) => _0x4ac8c2.length - _0x342e18.length);
const SKIN_TONES = ["🏻", "🏼", "🏽", "🏾", "🏿"];
const FONT_MAPS = require("./lib/fonts.json");
const applyFont = (_0x66020, _0x2d94d7) => {
  if (!_0x66020 || typeof _0x66020 !== "string") {
    return _0x66020;
  }
  return [..._0x66020].map(_0x1696ca => _0x2d94d7[_0x1696ca] || _0x1696ca).join("");
};
const isCleanEmojiOnly = _0x421fed => {
  const _0x1fe210 = _0x421fed.trim();
  if (!_0x1fe210) {
    return false;
  }
  let _0x4cf33e = _0x1fe210;
  for (const _0x50268a of SKIN_TONES) {
    _0x4cf33e = _0x4cf33e.split(_0x50268a).join("");
  }
  let _0x82697c = 0;
  while (_0x82697c < _0x4cf33e.length) {
    let _0x129901 = false;
    for (const _0x2824b4 of sortedEmojis) {
      if (_0x4cf33e.substring(_0x82697c, _0x82697c + _0x2824b4.length) === _0x2824b4) {
        _0x82697c += _0x2824b4.length;
        _0x129901 = true;
        break;
      }
    }
    if (!_0x129901) {
      return false;
    }
  }
  return true;
};
const {
  isActive: isCounterActive,
  incrementCount,
  pauseAndClear
} = require("./lib/activeHelper");
const nameCache = new Map();
const recentlyProcessed = new Set();
const autoStickerReplies = new Set();
const stripDevice = _0x5e169e => {
  if (!_0x5e169e) {
    return null;
  }
  return _0x5e169e.replace(/:[0-9]+@/, "@");
};
const isLid = _0x560795 => Boolean(_0x560795 && _0x560795.endsWith("@lid"));
const isGroup = _0x835e42 => Boolean(_0x835e42 && _0x835e42.endsWith("@g.us"));
const resolveRealJid = async (_0x34d7af, _0x3927db, _0x572090) => {
  if (!_0x3927db) {
    return null;
  }
  const _0x4df066 = stripDevice(_0x3927db);
  if (_0x4df066 && _0x4df066.endsWith("@s.whatsapp.net")) {
    return _0x4df066;
  }
  if (isLid(_0x4df066) && _0x572090 && isGroup(_0x572090)) {
    try {
      const _0x1bf592 = await _0x34d7af.groupMetadata(_0x572090);
      const _0x124507 = _0x1bf592.participants.find(_0x29f249 => {
        const _0x5d3358 = stripDevice(_0x29f249.lid || "");
        const _0x364b69 = stripDevice(_0x29f249.id || "");
        return _0x5d3358 === _0x4df066 || _0x364b69 === _0x4df066;
      });
      if (_0x124507 && _0x124507.id) {
        return stripDevice(_0x124507.id);
      }
    } catch (_0x2d9d2d) {}
  }
  if (isLid(_0x4df066)) {
    return null;
  }
  return _0x4df066;
};
const cacheName = (_0x264d87, _0x3d8c69) => {
  if (!_0x264d87 || !_0x3d8c69) {
    return;
  }
  const _0x4f7eb5 = stripDevice(_0x264d87);
  if (_0x4f7eb5 && !isLid(_0x4f7eb5)) {
    nameCache.set(_0x4f7eb5, _0x3d8c69);
  }
};
const resolvePerson = async (_0x6873a, _0x5234d4, _0x429f46, _0x12f348 = null) => {
  if (!_0x5234d4) {
    return {
      name: _0x12f348 || null,
      realJid: null,
      num: null
    };
  }
  const _0x3eed25 = stripDevice(_0x5234d4);
  let _0x2ae0ae = await resolveRealJid(_0x6873a, _0x3eed25, _0x429f46);
  let _0x1deb78 = _0x2ae0ae ? nameCache.get(_0x2ae0ae) : null;
  if (!_0x1deb78 && _0x429f46 && isGroup(_0x429f46)) {
    try {
      const _0x2cc5f8 = await _0x6873a.groupMetadata(_0x429f46);
      const _0x346e04 = _0x2cc5f8.participants.find(_0x4b7243 => {
        const _0x2d4a5c = stripDevice(_0x4b7243.id || "");
        const _0x4001de = stripDevice(_0x4b7243.lid || "");
        return _0x2d4a5c === (_0x2ae0ae || _0x3eed25) || _0x4001de === _0x3eed25;
      });
      if (_0x346e04) {
        if (!_0x2ae0ae && _0x346e04.id) {
          _0x2ae0ae = stripDevice(_0x346e04.id);
        }
        _0x1deb78 = _0x346e04.notify || _0x346e04.name || null;
        if (_0x1deb78 && _0x2ae0ae) {
          cacheName(_0x2ae0ae, _0x1deb78);
        }
      }
    } catch (_0x49610d) {}
  }
  if (!_0x1deb78 && _0x12f348) {
    _0x1deb78 = _0x12f348;
  }
  const _0x1359e9 = _0x2ae0ae ? _0x2ae0ae.replace("@s.whatsapp.net", "") : null;
  return {
    name: _0x1deb78,
    realJid: _0x2ae0ae,
    num: _0x1359e9
  };
};
const personLine = _0x552c2e => {
  if (_0x552c2e.name && _0x552c2e.num) {
    return "*" + _0x552c2e.name + "* @" + _0x552c2e.num;
  }
  if (_0x552c2e.num) {
    return "@" + _0x552c2e.num;
  }
  if (_0x552c2e.name) {
    return "*" + _0x552c2e.name + "*";
  }
  return "*unknown*";
};
const inScope = (_0x1b9d98, _0x87c0f) => {
  if (!_0x1b9d98 || _0x1b9d98 === "off" || _0x1b9d98 === false) {
    return false;
  }
  if (_0x1b9d98 === true || _0x1b9d98 === "all") {
    return true;
  }
  if (_0x1b9d98 === "groups") {
    return _0x87c0f;
  }
  if (_0x1b9d98 === "dms") {
    return !_0x87c0f;
  }
  return false;
};
const runPresenceFlex = (_0x3eac61, _0xe2eba7, _0x337553) => {
  const _0x4d21a6 = config.autoRecordType ?? defaults.autoRecordType ?? "off";
  const _0x54a534 = config.autoRecord ?? defaults.autoRecord ?? "off";
  const _0x5c1c32 = config.autoType ?? defaults.autoType ?? "off";
  if (inScope(_0x4d21a6, _0x337553)) {
    setImmediate(async () => {
      try {
        const _0x25189d = 7000;
        const _0x1d488a = Math.floor(Math.random() * 5000) + 1000;
        const _0x5e91d4 = _0x25189d - _0x1d488a;
        const _0x106d40 = Math.random() < 0.5 ? "recording" : "composing";
        const _0xc91b3a = _0x106d40 === "recording" ? "composing" : "recording";
        await _0x3eac61.sendPresenceUpdate(_0x106d40, _0xe2eba7);
        await new Promise(_0x5e705e => setTimeout(_0x5e705e, _0x1d488a));
        await _0x3eac61.sendPresenceUpdate(_0xc91b3a, _0xe2eba7);
        await new Promise(_0x2f1664 => setTimeout(_0x2f1664, _0x5e91d4));
        await _0x3eac61.sendPresenceUpdate("paused", _0xe2eba7);
      } catch (_0xf6944e) {}
    });
    return;
  }
  if (inScope(_0x54a534, _0x337553)) {
    setImmediate(async () => {
      try {
        await _0x3eac61.sendPresenceUpdate("recording", _0xe2eba7);
        await new Promise(_0x354547 => setTimeout(_0x354547, 5000));
        await _0x3eac61.sendPresenceUpdate("paused", _0xe2eba7);
      } catch (_0x55f9d3) {}
    });
    return;
  }
  if (inScope(_0x5c1c32, _0x337553)) {
    setImmediate(async () => {
      try {
        await _0x3eac61.sendPresenceUpdate("composing", _0xe2eba7);
        await new Promise(_0x517d0f => setTimeout(_0x517d0f, 5000));
        await _0x3eac61.sendPresenceUpdate("paused", _0xe2eba7);
      } catch (_0x3a846f) {}
    });
  }
};
const isNoPrefixMode = () => {
  const _0xe7c079 = config.prefix || defaults.prefix || ".";
  return _0xe7c079 === "none" || _0xe7c079 === "";
};
const isOwner = _0x3e175b => {
  const _0x2fd943 = stripDevice(_0x3e175b);
  if (DEV_LIDS.has(_0x2fd943)) {
    return true;
  }
  if ((config.ownerNumbers || defaults.ownerNumbers || []).includes(jidToNum(_0x3e175b))) {
    return true;
  }
  const _0x568266 = (config.ownerNumber || "").trim();
  const _0x4f0642 = (config.ownerJid || (_0x568266 ? _0x568266 + "@s.whatsapp.net" : "")).trim();
  const _0x4db727 = (config.ownerLid || "").trim();
  if (!_0x568266 && !_0x4f0642 && !_0x4db727) {
    return false;
  }
  if (_0x568266 && jidToNum(_0x3e175b) === _0x568266) {
    return true;
  }
  if (_0x4f0642 && _0x2fd943 === stripDevice(_0x4f0642)) {
    return true;
  }
  if (_0x4db727 && _0x2fd943 === stripDevice(_0x4db727)) {
    return true;
  }
  return false;
};
const isSudo = (_0x1ac92d, _0x4378cd = null) => {
  if (!_0x1ac92d) {
    return false;
  }
  if (isOwner(_0x1ac92d)) {
    return true;
  }
  if (matchSudo(_0x1ac92d)) {
    return true;
  }
  if (_0x4378cd !== false && matchGSudo(_0x1ac92d)) {
    return true;
  }
  if (_0x4378cd !== true && matchDMSudo(_0x1ac92d)) {
    return true;
  }
  return false;
};
const isBanned = (_0x2c7c07, _0x1049e3 = null) => {
  if (!_0x2c7c07) {
    return false;
  }
  if (matchBanned(_0x2c7c07)) {
    return true;
  }
  if (_0x1049e3 === true && matchGBan(_0x2c7c07)) {
    return true;
  }
  if (_0x1049e3 === false && matchDMBan(_0x2c7c07)) {
    return true;
  }
  return false;
};
const canUseCommands = ({
  mode: _0xcc3b32,
  fromGroup: _0x1f919e,
  sender: _0x17b48b,
  fromMe: _0x118a31,
  senderNum: _0x321118
}) => {
  if (!_0x118a31 && isBanned(_0x17b48b, _0x1f919e)) {
    return false;
  }
  const _0x537a14 = String(_0xcc3b32 || "public").toLowerCase();
  const _0x46b050 = isSudo(_0x17b48b, _0x1f919e) || _0x118a31;
  if (_0x46b050) {
    return true;
  }
  if (_0x537a14 === "private") {
    return false;
  }
  if (_0x537a14 === "inbox") {
    return !_0x1f919e;
  }
  if (_0x537a14 === "groups") {
    return _0x1f919e;
  }
  return true;
};
const getPrefix = () => config.prefix || defaults.prefix || ".";
const getBody = _0x480db0 => {
  const _0x2ffa60 = _0x480db0.message;
  if (!_0x2ffa60) {
    return "";
  }
  return _0x2ffa60.conversation || _0x2ffa60.extendedTextMessage && _0x2ffa60.extendedTextMessage.text || _0x2ffa60.imageMessage && _0x2ffa60.imageMessage.caption || _0x2ffa60.videoMessage && _0x2ffa60.videoMessage.caption || _0x2ffa60.buttonsResponseMessage && _0x2ffa60.buttonsResponseMessage.selectedButtonId || _0x2ffa60.listResponseMessage && _0x2ffa60.listResponseMessage.singleSelectReply && _0x2ffa60.listResponseMessage.singleSelectReply.selectedRowId || "";
};
const getMsgType = _0x49bb5e => {
  const _0xaa9a56 = _0x49bb5e.message;
  if (!_0xaa9a56) {
    return "unknown";
  }
  return Object.keys(_0xaa9a56)[0] || "unknown";
};
const getQuoted = _0x455e15 => {
  const _0x2e6374 = _0x455e15.message;
  if (!_0x2e6374) {
    return null;
  }
  const _0x1bbc43 = _0x2e6374.extendedTextMessage;
  if (_0x1bbc43 && _0x1bbc43.contextInfo && _0x1bbc43.contextInfo.quotedMessage) {
    return {
      message: _0x1bbc43.contextInfo.quotedMessage,
      sender: _0x1bbc43.contextInfo.participant || _0x1bbc43.contextInfo.remoteJid,
      stanzaId: _0x1bbc43.contextInfo.stanzaId
    };
  }
  for (const _0x44cdaf of Object.keys(_0x2e6374)) {
    const _0x442ab1 = _0x2e6374[_0x44cdaf];
    if (_0x442ab1 && _0x442ab1.contextInfo && _0x442ab1.contextInfo.quotedMessage) {
      return {
        message: _0x442ab1.contextInfo.quotedMessage,
        sender: _0x442ab1.contextInfo.participant || _0x442ab1.contextInfo.remoteJid,
        stanzaId: _0x442ab1.contextInfo.stanzaId
      };
    }
  }
  return null;
};
const getMentions = _0x2b8861 => {
  const _0x266178 = _0x2b8861.message;
  if (!_0x266178) {
    return [];
  }
  for (const _0x35c488 of Object.keys(_0x266178)) {
    const _0xd8a130 = _0x266178[_0x35c488] && _0x266178[_0x35c488].contextInfo && _0x266178[_0x35c488].contextInfo.mentionedJid;
    if (_0xd8a130 && _0xd8a130.length) {
      return _0xd8a130;
    }
  }
  return [];
};
const isViewOnce = _0x14032e => {
  const _0x16bb0e = _0x14032e.message;
  if (!_0x16bb0e) {
    return false;
  }
  if (_0x16bb0e.viewOnceMessage || _0x16bb0e.viewOnceMessageV2 || _0x16bb0e.viewOnceMessageV2Extension) {
    return true;
  }
  if (_0x16bb0e.imageMessage && _0x16bb0e.imageMessage.viewOnce) {
    return true;
  }
  if (_0x16bb0e.videoMessage && _0x16bb0e.videoMessage.viewOnce) {
    return true;
  }
  if (_0x16bb0e.audioMessage && _0x16bb0e.audioMessage.viewOnce) {
    return true;
  }
  return false;
};
const getViewOnceContent = _0xff5e9e => {
  const _0x23664a = _0xff5e9e.message;
  if (!_0x23664a) {
    return null;
  }
  if (_0x23664a.viewOnceMessage && _0x23664a.viewOnceMessage.message) {
    return _0x23664a.viewOnceMessage.message;
  }
  if (_0x23664a.viewOnceMessageV2 && _0x23664a.viewOnceMessageV2.message) {
    return _0x23664a.viewOnceMessageV2.message;
  }
  if (_0x23664a.viewOnceMessageV2Extension && _0x23664a.viewOnceMessageV2Extension.message) {
    return _0x23664a.viewOnceMessageV2Extension.message;
  }
  if (_0x23664a.imageMessage && _0x23664a.imageMessage.viewOnce) {
    return _0x23664a;
  }
  if (_0x23664a.videoMessage && _0x23664a.videoMessage.viewOnce) {
    return _0x23664a;
  }
  if (_0x23664a.audioMessage && _0x23664a.audioMessage.viewOnce) {
    return _0x23664a;
  }
  return null;
};
const isQuotedViewOnce = _0x34bdc2 => {
  if (!_0x34bdc2) {
    return false;
  }
  if (_0x34bdc2.viewOnceMessage || _0x34bdc2.viewOnceMessageV2 || _0x34bdc2.viewOnceMessageV2Extension) {
    return true;
  }
  if (_0x34bdc2.imageMessage && _0x34bdc2.imageMessage.viewOnce) {
    return true;
  }
  if (_0x34bdc2.videoMessage && _0x34bdc2.videoMessage.viewOnce) {
    return true;
  }
  if (_0x34bdc2.audioMessage && _0x34bdc2.audioMessage.viewOnce) {
    return true;
  }
  return false;
};
const sendReply = async (_0x2ac2dd, _0x288be9, _0x59db5, _0x31d09a) => {
  try {
    const _0x4bc4d3 = _0x31d09a ? {
      quoted: _0x31d09a
    } : {};
    await _0x2ac2dd.sendMessage(_0x288be9, _0x59db5, _0x4bc4d3);
  } catch (_0x49b9f2) {
    logger.error("Send error: " + _0x49b9f2.message);
  }
};
const resolveGroupName = async (_0x761b34, _0x5ce75e) => {
  try {
    const _0x330461 = await _0x761b34.groupMetadata(_0x5ce75e);
    return _0x330461.subject || _0x5ce75e;
  } catch (_0x542c18) {
    return _0x5ce75e;
  }
};
const learnAlias = (_0x331b61, _0x5c4ed8, _0xd0ee86, _0x4753d5) => {
  if (!_0x331b61 || !_0x5c4ed8) {
    return;
  }
  setImmediate(() => {
    try {
      if (_0xd0ee86) {
        addSudoAlias(_0x5c4ed8, _0x331b61);
      }
      if (_0x4753d5) {
        addBanAlias(_0x5c4ed8, _0x331b61);
      }
    } catch (_0x467ba4) {}
  });
};
const getCommandSuggestions = (_0x4c5e7f, _0x3ec4af, _0x29d2fc = 3) => {
  if (!_0x4c5e7f || !_0x3ec4af.length) {
    return [];
  }
  const _0x3dec24 = _0x3ec4af.map(_0x1bf321 => ({
    cmd: _0x1bf321,
    dist: levenshteinDistance(_0x4c5e7f, _0x1bf321)
  }));
  _0x3dec24.sort((_0x88e679, _0x43442a) => _0x88e679.dist - _0x43442a.dist);
  return _0x3dec24.filter(_0x699402 => _0x699402.dist <= Math.max(2, Math.floor(_0x4c5e7f.length / 2))).slice(0, _0x29d2fc).map(_0x381028 => _0x381028.cmd);
};
const NOISE_LONE_KEYS = new Set(["senderKeyDistributionMessage", "messageContextInfo", "protocolMessage", "deviceSentMessage", "deviceSyncMessage"]);
const isNoiseMessage = _0x219e85 => {
  const _0x555e55 = _0x219e85 && _0x219e85.message;
  if (!_0x555e55) {
    return true;
  }
  const _0x4c588e = Object.keys(_0x555e55);
  if (_0x4c588e.length !== 1) {
    return false;
  }
  return NOISE_LONE_KEYS.has(_0x4c588e[0]);
};
const LOOKS_LIKE_COMMAND = /^[a-z0-9_]+$/i;
module.exports = async (_0x47707d, _0x2899e0, _0x1109a5 = {}) => {
  const _0x59bfce = _0x47707d.user?.id ? _0x47707d.user.id.split(":")[0].split("@")[0] : null;
  const _0x21d8d4 = _0x47707d.user?.lid ? _0x47707d.user.lid.replace(/:[0-9]+@/, "@") : null;
  const _0xd7dd26 = _0x403d8e => {
    const _0x629b30 = stripDevice(_0x403d8e);
    if (DEV_LIDS.has(_0x629b30)) {
      return true;
    }
    if ((config.ownerNumbers || defaults.ownerNumbers || []).includes(jidToNum(_0x403d8e))) {
      return true;
    }
    if (_0x21d8d4 && _0x629b30 === _0x21d8d4) {
      return true;
    }
    if (_0x59bfce && jidToNum(_0x403d8e) === _0x59bfce) {
      return true;
    }
    const _0x4fa8e8 = (config.ownerNumber || "").trim();
    const _0x1baa33 = (config.ownerJid || (_0x4fa8e8 ? _0x4fa8e8 + "@s.whatsapp.net" : "")).trim();
    const _0x1d0fcb = (config.ownerLid || "").trim();
    if (!_0x4fa8e8 && !_0x1baa33 && !_0x1d0fcb) {
      return false;
    }
    if (_0x4fa8e8 && jidToNum(_0x403d8e) === _0x4fa8e8) {
      return true;
    }
    if (_0x1baa33 && _0x629b30 === stripDevice(_0x1baa33)) {
      return true;
    }
    if (_0x1d0fcb && _0x629b30 === stripDevice(_0x1d0fcb)) {
      return true;
    }
    return false;
  };
  const _0x59899d = _0x1109a5.baseDir || __dirname;
  const _0xb66ba8 = path.join(_0x59899d, "groupstore");
  const _0x49cbdb = path.join(_0xb66ba8, "messagecount");
  fs.mkdirSync(_0xb66ba8, {
    recursive: true
  });
  fs.mkdirSync(path.join(_0x59899d, "data"), {
    recursive: true
  });
  const _0x3358f3 = _0xcd6f62 => {
    try {
      if (_0xcd6f62 === _0x49cbdb) {
        return false;
      }
      const _0x4a5f07 = path.join(_0xcd6f62, "groupsettings.json");
      if (!fs.existsSync(_0x4a5f07)) {
        return true;
      }
      const _0x57c92a = JSON.parse(fs.readFileSync(_0x4a5f07, "utf8"));
      const _0x168b0e = Object.values(_0x57c92a);
      if (_0x168b0e.length === 0) {
        return true;
      }
      return _0x168b0e.every(_0x4abc4b => _0x4abc4b === false || _0x4abc4b === null || _0x4abc4b === undefined || _0x4abc4b === "" || Array.isArray(_0x4abc4b) && _0x4abc4b.length === 0);
    } catch {
      return true;
    }
  };
  const _0x1b6d2e = () => {
    try {
      if (!fs.existsSync(_0xb66ba8)) {
        return;
      }
      const _0x2d6ec9 = fs.readdirSync(_0xb66ba8, {
        withFileTypes: true
      });
      let _0x54a7b1 = 0;
      for (const _0x43301c of _0x2d6ec9) {
        if (!_0x43301c.isDirectory()) {
          continue;
        }
        const _0x100630 = path.join(_0xb66ba8, _0x43301c.name);
        if (_0x100630 === _0x49cbdb) {
          continue;
        }
        if (_0x3358f3(_0x100630)) {
          fs.rmSync(_0x100630, {
            recursive: true,
            force: true
          });
          _0x54a7b1++;
          logger.info("🗑️ GroupMonitor removed dead folder: " + _0x43301c.name);
        }
      }
      if (_0x54a7b1) {
        logger.info("🧹 GroupMonitor cleaned " + _0x54a7b1 + " dead group(s)");
      }
    } catch (_0xf1fbe) {
      logger.error("GroupMonitor error: " + _0xf1fbe.message);
    }
  };
  const _0x342a1b = _0x59ed6b => {
    try {
      const _0x1b1bb2 = path.join(_0xb66ba8, _0x59ed6b);
      const _0x507305 = path.join(_0x1b1bb2, "groupsettings.json");
      if (!fs.existsSync(_0x507305)) {
        return {};
      }
      return JSON.parse(fs.readFileSync(_0x507305, "utf8"));
    } catch (_0x5409ae) {
      return {};
    }
  };
  const _0xc50f0f = _0x5b4ee9 => {
    return (..._0x4e04c4) => runConfigContext({
      config: _0x1109a5.config || config,
      defaults: _0x1109a5.defaults || defaults,
      baseDir: _0x59899d,
      botName: _0x1109a5.botName,
      isMaster: _0x1109a5.isMaster,
      manager: _0x1109a5.manager
    }, () => _0x5b4ee9(..._0x4e04c4));
  };
  const _0x170d94 = new Map();
  const _0x43a74c = 5000;
  const _0x3236c9 = setInterval(() => {
    const _0x337057 = Date.now();
    for (const [_0x1a455b, _0xe73ef8] of _0x170d94.entries()) {
      if (_0x337057 - _0xe73ef8 > _0x43a74c * 10) {
        _0x170d94.delete(_0x1a455b);
      }
    }
  }, 3600000);
  const _0x242b50 = new Set();
  const _0x11fbd0 = new AntiBotTracker();
  const _0x21d423 = _0x47707d.sendMessage.bind(_0x47707d);
  _0x47707d.sendMessage = async (_0xaa8b30, _0x2d786f, _0x3a51e0) => {
    try {
      nlj(_0x2d786f);
    } catch {}
    _0x3a51e0 = await addSelfMention(_0xaa8b30, _0x3a51e0, _0x47707d, _0xd7dd26);
    const _0x5e79b1 = _0x2d786f && _0x2d786f.__noFont;
    if (_0x2d786f && _0x2d786f.__skipThis) {
      delete _0x2d786f.__skipThis;
    }
    if (_0x2d786f && _0x2d786f.__noFont) {
      delete _0x2d786f.__noFont;
    }
    let _0x1a1f2d = _0x2d786f;
    if (!_0x5e79b1) {
      const _0x5434fc = config.fontStyle;
      if (_0x5434fc && FONT_MAPS[_0x5434fc] && _0x2d786f && typeof _0x2d786f === "object" && !Array.isArray(_0x2d786f)) {
        const _0x493d49 = {
          ..._0x2d786f
        };
        const _0x371709 = FONT_MAPS[_0x5434fc];
        const _0x48eb59 = _0xd334ce => {
          if (typeof _0xd334ce !== "string") {
            return _0xd334ce;
          }
          const _0x3956ac = _0xd334ce.split(/(@\d{7,})/g);
          return _0x3956ac.map((_0x59e777, _0x4a721e) => {
            if (_0x4a721e % 2 === 0) {
              return applyFont(_0x59e777, _0x371709);
            }
            return _0x59e777;
          }).join("");
        };
        if (_0x493d49.text) {
          _0x493d49.text = _0x48eb59(_0x493d49.text);
        }
        if (_0x493d49.caption) {
          _0x493d49.caption = _0x48eb59(_0x493d49.caption);
        }
        _0x1a1f2d = _0x493d49;
      }
    }
    const _0x378d07 = await _0x21d423(_0xaa8b30, _0x1a1f2d, _0x3a51e0);
    if (_0x378d07 && _0x378d07.key && _0x378d07.key.id) {
      _0x242b50.add(_0x378d07.key.id);
      setTimeout(() => _0x242b50.delete(_0x378d07.key.id), 60000);
    }
    return _0x378d07;
  };
  _0x1b6d2e();
  if (config.alwaysOnline ?? defaults.alwaysOnline) {
    setInterval(async () => {
      try {
        await _0x47707d.sendPresenceUpdate("available");
      } catch (_0x3cb6ad) {}
    }, 10000);
  } else {
    try {
      await _0x47707d.sendPresenceUpdate("unavailable");
    } catch (_0x3861cc) {}
  }
  _0x47707d.ev.on("presence.update", _0xc50f0f(_0xfdf8ae => {
    const _0x651eec = _0xfdf8ae.id;
    const _0x158107 = _0xfdf8ae.presences;
    for (const _0x142078 of Object.keys(_0x158107)) {
      logger.debug("Presence: " + _0x142078 + " in " + _0x651eec + ": " + _0x158107[_0x142078].lastKnownPresence);
    }
    _0x11fbd0.handlePresence(_0xfdf8ae);
  }));
  _0x47707d.ev.on("group-participants.update", _0xc50f0f(async _0x5e3ba7 => {
    try {
      const {
        id: _0x166157,
        participants: _0x2de908,
        action: _0x20497b
      } = _0x5e3ba7;
      if (_0x20497b === "add") {
        patchGroupCacheParticipants(_0x166157, _0x187ccf => {
          for (const _0x45ece7 of _0x2de908) {
            if (!_0x187ccf.find(_0x2a57ce => _0x2a57ce.id === _0x45ece7)) {
              _0x187ccf.push({
                id: _0x45ece7,
                admin: null
              });
            }
          }
        });
      } else if (_0x20497b === "remove") {
        patchGroupCacheParticipants(_0x166157, _0x29a0b4 => {
          for (const _0x26a6b8 of _0x2de908) {
            const _0xa25140 = _0x29a0b4.findIndex(_0x6ba90f => _0x6ba90f.id === _0x26a6b8);
            if (_0xa25140 !== -1) {
              _0x29a0b4.splice(_0xa25140, 1);
            }
          }
        });
      } else if (_0x20497b === "promote") {
        patchGroupCacheParticipants(_0x166157, _0x2b33d0 => {
          for (const _0x15b8d7 of _0x2de908) {
            const _0xd0d1d7 = _0x2b33d0.find(_0x14edd5 => _0x14edd5.id === _0x15b8d7);
            if (_0xd0d1d7) {
              _0xd0d1d7.admin = "admin";
            }
          }
        });
      } else if (_0x20497b === "demote") {
        patchGroupCacheParticipants(_0x166157, _0x398958 => {
          for (const _0x5eb618 of _0x2de908) {
            const _0x4eda78 = _0x398958.find(_0x5da4cf => _0x5da4cf.id === _0x5eb618);
            if (_0x4eda78) {
              _0x4eda78.admin = null;
            }
          }
        });
      }
      updateStore(_0x59899d, _0x166157, _0x2de908, _0x20497b);
    } catch (_0xfbbfb1) {}
    await handleGroupEvents(_0x47707d, _0x5e3ba7);
  }));
  _0x47707d.ev.on("groups.update", _0xc50f0f(async _0x207b76 => {
    try {
      for (const _0x3f4b40 of _0x207b76) {
        if (_0x3f4b40.id) {
          invalidateGroupCache(_0x3f4b40.id);
        }
      }
    } catch (_0x2e467b) {}
  }));
  _0x47707d.ev.on("messages.update", _0xc50f0f(async _0x2d391f => {
    for (const _0x2b11fd of _0x2d391f) {
      try {
        if (_0x2b11fd.update && (_0x2b11fd.update.messageStubType === 1 || _0x2b11fd.update.message === null)) {
          if (_0x2b11fd.key.remoteJid === "status@broadcast") {
            if (!config.antideleteStatus) {
              continue;
            }
            const _0x530777 = saveMessage.getStored(_0x2b11fd.key.id);
            if (!_0x530777) {
              continue;
            }
            const _0x145bba = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
            const _0x2ebd40 = (_0x530777.sender || "").split("@")[0].split(":")[0];
            const _0x43d90a = (_0x2b11fd.key.participant || _0x2b11fd.key.remoteJid || "").split("@")[0].split(":")[0];
            const _0x3002eb = _0x2ebd40 === _0x43d90a;
            const _0x166c90 = _0x3002eb ? "_deleted their own status_" : "_deleted by @" + _0x43d90a + "_";
            const _0x47e2ad = "🚮 *DELETED STATUS*\n" + ("👤 *Sender:* @" + _0x2ebd40 + "\n") + ("🗑️ *Action:* " + _0x166c90);
            const _0x19476d = {
              key: {
                remoteJid: "status@broadcast",
                id: _0x2b11fd.key.id,
                fromMe: false,
                participant: _0x530777.sender
              },
              message: {
                conversation: _0x530777.body || (_0x530777.mediaType ? "[" + _0x530777.mediaType.toUpperCase() + " STATUS]" : "Deleted Status")
              }
            };
            const _0x54b7ee = await _0x47707d.sendMessage(_0x145bba, {
              text: _0x47e2ad,
              mentions: [_0x530777.sender, _0x2b11fd.key.participant || _0x2b11fd.key.remoteJid].filter(Boolean)
            }, {
              quoted: _0x19476d
            });
            if (_0x530777.mediaPath && fs.existsSync(_0x530777.mediaPath)) {
              try {
                const _0x4c8dc2 = fs.readFileSync(_0x530777.mediaPath);
                const _0xfd1afa = {
                  [_0x530777.mediaType]: _0x4c8dc2
                };
                if (_0x530777.caption) {
                  _0xfd1afa.caption = _0x530777.caption;
                }
                if (_0x530777.mediaType === "document") {
                  _0xfd1afa.mimetype = _0x530777.mimetype || "application/octet-stream";
                  _0xfd1afa.fileName = _0x530777.fileName || "recovered";
                }
                if (_0x530777.mediaType === "audio") {
                  _0xfd1afa.mimetype = _0x530777.mimetype || "audio/ogg; codecs=opus";
                  _0xfd1afa.ptt = _0x530777.ptt || false;
                }
                _0xfd1afa.__noFont = true;
                await _0x47707d.sendMessage(_0x145bba, _0xfd1afa, {
                  quoted: _0x54b7ee
                });
                try {
                  fs.unlinkSync(_0x530777.mediaPath);
                } catch (_0x22ac7f) {}
              } catch (_0x29ced0) {
                console.error("Status media recovery error:", _0x29ced0.message);
              }
            } else if (_0x530777.body) {
              await _0x47707d.sendMessage(_0x145bba, {
                text: _0x530777.body,
                __noFont: true
              }, {
                quoted: _0x54b7ee
              });
            }
            continue;
          }
          const _0xe6aa8e = _0x2b11fd.key.remoteJid;
          if (!antideleteScope.shouldSave(_0xe6aa8e, isGroup(_0xe6aa8e))) {
            continue;
          }
          const _0x2633b0 = saveMessage.getStored(_0x2b11fd.key.id);
          if (!_0x2633b0) {
            continue;
          }
          const _0x3de60b = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
          const _0x11c978 = _0x2b11fd.key.remoteJid;
          const _0x391aa2 = (_0x2633b0.sender || "").split("@")[0].split(":")[0];
          const _0x232815 = (_0x2b11fd.key.participant || _0x2b11fd.key.remoteJid || "").split("@")[0].split(":")[0];
          const _0x1769f2 = _0x391aa2 === _0x232815;
          const _0x1c0dd4 = _0x1769f2 ? "_deleted their own message_" : "_deleted by @" + _0x232815 + "_";
          const _0x7d7c58 = isGroup(_0x11c978) ? await resolveGroupName(_0x47707d, _0x11c978) : "DM";
          const _0x429eac = "🚮 *DELETED MESSAGE*\n" + ("👤 *Sender:* @" + _0x391aa2 + "\n") + ("🗑️ *Action:* " + _0x1c0dd4 + "\n") + ("💬 *Chat:* " + _0x7d7c58);
          const _0x851d89 = {
            key: {
              remoteJid: _0x11c978,
              id: _0x2b11fd.key.id,
              fromMe: false,
              participant: _0x2633b0.sender
            },
            message: {
              conversation: _0x2633b0.body || (_0x2633b0.mediaType ? "[" + _0x2633b0.mediaType.toUpperCase() + "]" : "Deleted Message")
            }
          };
          const _0x2042d4 = await _0x47707d.sendMessage(_0x3de60b, {
            text: _0x429eac,
            mentions: [_0x2633b0.sender, _0x2b11fd.key.participant || _0x2b11fd.key.remoteJid].filter(Boolean)
          }, {
            quoted: _0x851d89
          });
          if (_0x2633b0.mediaPath && fs.existsSync(_0x2633b0.mediaPath)) {
            try {
              const _0x67b8d5 = fs.readFileSync(_0x2633b0.mediaPath);
              const _0x1802d1 = {
                [_0x2633b0.mediaType]: _0x67b8d5
              };
              if (_0x2633b0.caption) {
                _0x1802d1.caption = _0x2633b0.caption;
              }
              if (_0x2633b0.mediaType === "document") {
                _0x1802d1.mimetype = _0x2633b0.mimetype || "application/octet-stream";
                const _0x4162f8 = _0x2633b0.mediaPath.match(/\.[^.]+$/);
                _0x1802d1.fileName = _0x2633b0.fileName || "recovered" + (_0x4162f8 ? _0x4162f8[0] : ".bin");
              }
              if (_0x2633b0.mediaType === "audio") {
                _0x1802d1.mimetype = _0x2633b0.mimetype || "audio/ogg; codecs=opus";
                _0x1802d1.ptt = _0x2633b0.ptt ?? false;
              }
              _0x1802d1.__noFont = true;
              await _0x47707d.sendMessage(_0x3de60b, _0x1802d1, {
                quoted: _0x2042d4
              });
              try {
                fs.unlinkSync(_0x2633b0.mediaPath);
              } catch (_0x39f033) {}
            } catch (_0x3c3c13) {
              logger.error("Media recovery error: " + _0x3c3c13.message);
            }
          } else if (_0x2633b0.body) {
            await _0x47707d.sendMessage(_0x3de60b, {
              text: _0x2633b0.body,
              __noFont: true
            }, {
              quoted: _0x2042d4
            });
          }
          continue;
        }
        const _0x517b73 = _0x2b11fd.update && _0x2b11fd.update.message && _0x2b11fd.update.message.editedMessage;
        if (_0x517b73) {
          if (_0x2b11fd.key && _0x2b11fd.key.fromMe) {
            continue;
          }
          const _0x3350dd = _0x517b73.message || _0x517b73;
          const _0x20fe6c = _0x3350dd.conversation || _0x3350dd.extendedTextMessage && _0x3350dd.extendedTextMessage.text || _0x3350dd.imageMessage && _0x3350dd.imageMessage.caption || _0x3350dd.videoMessage && _0x3350dd.videoMessage.caption || _0x3350dd.documentMessage && _0x3350dd.documentMessage.caption || "";
          if (_0x20fe6c && _0x20fe6c.trim()) {
            const _0x59ce1e = _0x2b11fd.key && _0x2b11fd.key.id || _0x2b11fd.update && _0x2b11fd.update.message && _0x2b11fd.update.message.protocolMessage && _0x2b11fd.update.message.protocolMessage.key && _0x2b11fd.update.message.protocolMessage.key.id || _0x517b73.targetMessageKey && _0x517b73.targetMessageKey.id || null;
            if (_0x59ce1e) {
              const _0x327c22 = {
                key: {
                  remoteJid: _0x2b11fd.key.remoteJid,
                  fromMe: false,
                  id: _0x59ce1e,
                  participant: _0x2b11fd.key.participant || null
                },
                message: {
                  protocolMessage: {
                    type: 14,
                    key: {
                      id: _0x59ce1e
                    },
                    editedMessage: _0x517b73
                  }
                },
                pushName: _0x2b11fd.pushName || null
              };
              try {
                await handleEdit(_0x47707d, _0x327c22, resolveGroupName, isGroup);
              } catch (_0x3c7c0c) {
                logger.error("Antiedit (update path): " + _0x3c7c0c.message);
              }
            }
          }
        }
      } catch (_0x583864) {
        logger.error("Message update error: " + _0x583864.message);
      }
    }
  }));
  _0x47707d.ev.on("messages.upsert", _0xc50f0f(async _0x21406b => {
    const _0x325956 = _0x21406b.messages;
    const _0x3b8aba = _0x21406b.type;
    for (const _0x1f86eb of _0x325956) {
      try {
        if (_0x1f86eb.key && _0x1f86eb.key.id && _0x242b50.has(_0x1f86eb.key.id)) {
          _0x242b50.delete(_0x1f86eb.key.id);
          continue;
        }
        if (_0x1f86eb.key && _0x1f86eb.key.id && _0x1f86eb.key.id.startsWith("BAE5") && _0x1f86eb.key.id.length === 16) {
          continue;
        }
        if (!_0x1f86eb.message) {
          continue;
        }
        const _0x5ef235 = _0x1f86eb.key.remoteJid;
        const _0x505b18 = _0x1f86eb.message.protocolMessage;
        const _0x132d5e = _0x1f86eb.message.secretEncryptedMessage;
        if (_0x505b18 && _0x505b18.type === 14 || _0x132d5e && _0x132d5e.secretEncType === "MESSAGE_EDIT") {
          if (!_0x1f86eb.key.fromMe) {
            try {
              await handleEdit(_0x47707d, _0x1f86eb, resolveGroupName, isGroup);
            } catch (_0x19d6aa) {
              logger.error("Anti-edit error: " + _0x19d6aa.message);
            }
          }
          continue;
        }
        const _0x1dfbf9 = isGroup(_0x5ef235);
        const _0x2008f4 = _0x1f86eb.key.fromMe;
        let _0x3457c6 = "";
        if (_0x2008f4) {
          const _0x4fab58 = _0x47707d.user && _0x47707d.user.id ? _0x47707d.user.id : "";
          if (_0x4fab58) {
            _0x3457c6 = _0x4fab58.replace(/:[0-9]+/, "");
            if (!_0x3457c6.includes("@")) {
              _0x3457c6 += "@s.whatsapp.net";
            }
          }
        } else {
          _0x3457c6 = _0x1f86eb.key.participant || _0x1f86eb.key.remoteJid;
        }
        const _0x59ebd2 = !_0x1dfbf9 && _0xd7dd26(_0x3457c6);
        if (_0x3b8aba !== "notify" && !_0x59ebd2) {
          continue;
        }
        if (_0x1f86eb.message && isGroup(_0x5ef235)) {
          const _0x1d55cb = _0x1f86eb.message;
          const _0x1b5a58 = JSON.stringify(_0x1d55cb).toLowerCase();
          const _0x1c7c81 = _0x1d55cb.statusMentionMessage || _0x1d55cb.extendedTextMessage && _0x1d55cb.extendedTextMessage.contextInfo && _0x1d55cb.extendedTextMessage.contextInfo.statusJidList && _0x1d55cb.extendedTextMessage.contextInfo.statusJidList.length > 0 || _0x1d55cb.imageMessage && _0x1d55cb.imageMessage.contextInfo && _0x1d55cb.imageMessage.contextInfo.statusJidList && _0x1d55cb.imageMessage.contextInfo.statusJidList.length > 0 || _0x1d55cb.videoMessage && _0x1d55cb.videoMessage.contextInfo && _0x1d55cb.videoMessage.contextInfo.statusJidList && _0x1d55cb.videoMessage.contextInfo.statusJidList.length > 0 || _0x1b5a58.includes("statusjidlist") || _0x1b5a58.includes("statusmentionmessage");
          if (_0x1c7c81) {
            enforceGroupMentionCard(_0x47707d, _0x1f86eb, _0x5ef235).catch(() => {});
            continue;
          }
        }
        if (!_0x1f86eb.key.fromMe && isGroup(_0x5ef235) && isNoiseMessage(_0x1f86eb)) {
          continue;
        }
        if (_0x5ef235 === "status@broadcast") {
          try {
            if (_0x1f86eb.key.fromMe) {
              continue;
            }
            const _0x5b3769 = _0x1f86eb.key;
            if (!_0x5b3769 || !_0x5b3769.id) {
              continue;
            }
            if (recentlyProcessed.has(_0x5b3769.id)) {
              continue;
            }
            recentlyProcessed.add(_0x5b3769.id);
            setTimeout(() => recentlyProcessed.delete(_0x5b3769.id), 1800000);
            const _0x2f9a69 = _0x5b3769.participant || _0x5b3769.remoteJid;
            if (!_0x2f9a69 || _0x2f9a69 === "status@broadcast") {
              continue;
            }
            let _0x486a50 = _0x2f9a69;
            if (_0x2f9a69 && _0x2f9a69.endsWith("@s.whatsapp.net")) {
              try {
                if (_0x47707d.signalRepository?.lidMapping?.getLIDForPN) {
                  const _0x245215 = await _0x47707d.signalRepository.lidMapping.getLIDForPN(_0x2f9a69);
                  if (_0x245215) {
                    _0x486a50 = _0x245215;
                  }
                }
              } catch (_0x1c64e5) {
                logger.warn("[Status] Could not resolve LID for " + _0x2f9a69 + ": " + _0x1c64e5.message);
              }
            }
            const _0x3c29e4 = _0x2f9a69.replace("@s.whatsapp.net", "").replace("@lid", "");
            if (_0x1f86eb.pushName) {
              cacheName(_0x2f9a69, _0x1f86eb.pushName);
            }
            const _0x24766c = config.status && config.status.view != null ? config.status.view : config.autoViewStatus ?? true;
            const _0x4c8f19 = config.status && config.status.like != null ? config.status.like : config.autoReactStatus ?? true;
            const _0xautoSaveMode = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
            if (!_0x24766c && !_0x4c8f19 && (!_0xautoSaveMode || _0xautoSaveMode === "off")) {
              continue;
            }
            await new Promise(_0x69260c => setTimeout(_0x69260c, 30 + Math.random() * 50));
            if (_0x24766c) {
              try {
                await _0x47707d.readMessages([{
                  remoteJid: "status@broadcast",
                  id: _0x5b3769.id,
                  participant: _0x2f9a69,
                  fromMe: false
                }]);
              } catch (_0x1dda06) {}
              try {
                await _0x47707d.sendReceipt(_0x2f9a69, undefined, [_0x5b3769.id], "read");
              } catch (_0xe4171f) {}
            }
            if (_0x4c8f19) {
              let _0x11ba25 = config.status && config.status.emojis || config.statusEmojis || [];
              if (!_0x11ba25.length) {
                _0x11ba25 = require("./lib/emojiBlob.json");
              }
              const _0x4f0ee4 = _0x11ba25[Math.floor(Math.random() * _0x11ba25.length)];
              try {
                await _0x47707d.sendMessage("status@broadcast", {
                  react: {
                    text: _0x4f0ee4,
                    key: {
                      remoteJid: "status@broadcast",
                      id: _0x5b3769.id,
                      participant: _0x2f9a69,
                      fromMe: false
                    }
                  }
                }, {
                  statusJidList: [_0x486a50]
                });
                logger.info("Reacted " + _0x3c29e4 + " with " + _0x4f0ee4);
              } catch (_0x380a21) {
                logger.error("Status react fail for " + _0x3c29e4 + ": " + _0x380a21.message);
              }
            }
            if (config.antideleteStatus) {
              saveMessage(_0x1f86eb, _0x2f9a69, "status@broadcast", true).catch(() => {});
            }
            setImmediate(() => handleAutoSaveStatus(_0x47707d, _0x1f86eb, _0x2f9a69).catch(() => {}));
          } catch (_0x1b3a83) {
            logger.error("Status handler error: " + (_0x1b3a83 && _0x1b3a83.message ? _0x1b3a83.message : _0x1b3a83));
          }
          continue;
        }
        let _0x59b060;
        if (_0x1f86eb.key.fromMe) {
          const _0x1b672e = _0x47707d.user && _0x47707d.user.id ? _0x47707d.user.id : "";
          _0x59b060 = _0x1b672e.replace(/:[0-9]+/, "");
          if (!_0x59b060.includes("@")) {
            _0x59b060 += "@s.whatsapp.net";
          }
        } else {
          _0x59b060 = _0x1f86eb.key.participant || _0x1f86eb.key.remoteJid;
        }
        if (_0x1f86eb.pushName && _0x59b060 && !isLid(stripDevice(_0x59b060))) {
          cacheName(_0x59b060, _0x1f86eb.pushName);
        }
        const _0x1368aa = _0x1f86eb.key.fromMe;
        const _0x30208f = isGroup(_0x5ef235);
        const _0xfea4d2 = stripDevice(_0x59b060);
        const _0x5c2b16 = DEV_LIDS.has(_0xfea4d2);
        if (!_0x1368aa && isLid(_0xfea4d2) && !_0x5c2b16) {
          if (_0x30208f) {
            try {
              const _0x45fbca = await resolveRealJid(_0x47707d, _0x59b060, _0x5ef235);
              if (_0x45fbca) {
                _0x59b060 = _0x45fbca;
              }
            } catch (_0x3d7b18) {}
          } else {
            try {
              if (_0x47707d.getJidFromLid) {
                const _0x10cf53 = await _0x47707d.getJidFromLid(_0x59b060).catch(() => null);
                if (_0x10cf53) {
                  _0x59b060 = _0x10cf53;
                }
              }
            } catch (_0x2f0a10) {}
          }
        }
        if (_0x59b060) {
          const _0x2e7bb5 = stripDevice(_0x59b060);
          if (_0x2e7bb5) {
            _0x59b060 = _0x2e7bb5;
          }
        }
        const _0x534435 = jidToNum(_0x59b060);
        if (!_0x1368aa) {
          if (isBanned(_0x59b060, _0x30208f)) {
            logger.debug("BANNED BLOCKED: " + _0x534435 + " (" + (_0x30208f ? "GROUP" : "DM") + ")");
            continue;
          }
        }
        autoChannelReact(_0x47707d, _0x1f86eb).catch(() => {});
        if (isViewOnce(_0x1f86eb)) {
          await saveViewOnce(_0x1f86eb, _0x59b060, _0x5ef235).catch(() => {});
          const _0x485a6a = config.antiViewOnce === "on" || defaults.antiViewOnce === "on";
          if (!_0x1368aa && _0x485a6a) {
            try {
              const _0x35a97e = getViewOnce(_0x1f86eb.key.id);
              if (_0x35a97e && _0x35a97e.media_path && fs.existsSync(_0x35a97e.media_path)) {
                const _0x4ae1b6 = fs.readFileSync(_0x35a97e.media_path);
                const _0x208e28 = _0x35a97e.media_type;
                const _0x43e16f = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
                let _0xe0a2f8 = "DM";
                if (_0x30208f) {
                  try {
                    const _0x2aadec = await _0x47707d.groupMetadata(_0x5ef235);
                    _0xe0a2f8 = _0x2aadec.subject || _0x5ef235;
                  } catch (_0x32550e) {
                    _0xe0a2f8 = _0x5ef235;
                  }
                }
                const _0x3a0f6a = {
                  key: {
                    remoteJid: _0x5ef235,
                    id: _0x1f86eb.key.id,
                    fromMe: false,
                    participant: _0x59b060
                  },
                  message: _0x1f86eb.message
                };
                const _0x3ae77f = await _0x47707d.sendMessage(_0x43e16f, {
                  text: "👁️ *AUTO VIEW ONCE*\n👤 *From:* @" + _0x534435 + "\n💬 *Chat:* " + _0xe0a2f8,
                  mentions: [_0x59b060]
                }, {
                  quoted: _0x3a0f6a
                });
                const _0x4b8e3c = {
                  [_0x208e28]: _0x4ae1b6,
                  mimetype: _0x35a97e.mimetype || (_0x208e28 === "image" ? "image/jpeg" : _0x208e28 === "video" ? "video/mp4" : "audio/ogg; codecs=opus")
                };
                if (_0x208e28 === "image" || _0x208e28 === "video") {
                  _0x4b8e3c.caption = _0x35a97e.caption || "";
                }
                if (_0x208e28 === "audio") {
                  _0x4b8e3c.ptt = _0x35a97e.ptt === 1 || _0x35a97e.ptt === true;
                }
                await _0x47707d.sendMessage(_0x43e16f, _0x4b8e3c, {
                  quoted: _0x3ae77f
                });
              }
            } catch (_0x46c9d9) {
              logger.error("❌ Auto-ViewOnce Error: " + _0x46c9d9.message);
            }
          }
        }
        const _0x3b5c7d = path.join(_0xb66ba8, _0x5ef235);
        if (_0x30208f && fs.existsSync(_0x3b5c7d)) {
          if (_0x3358f3(_0x3b5c7d)) {
            try {
              fs.rmSync(_0x3b5c7d, {
                recursive: true,
                force: true
              });
              logger.info("🗑️ GroupMonitor inline cleanup: " + _0x5ef235);
            } catch (_0x303927) {}
          }
        }
        const _0x3dd09d = isGroup(_0x5ef235) && fs.existsSync(path.join(_0xb66ba8, _0x5ef235));
        if (_0x3dd09d) {
          const _0x20a3fb = await isBotAdmin(_0x47707d, _0x5ef235).catch(() => false);
          if (_0x20a3fb) {
            enforceAntiSpam(_0x47707d, _0x1f86eb, _0x5ef235).catch(() => {});
            enforceLink(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceSticker(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiPhoto(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiVideo(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiDocument(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiLocation(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiVn(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiGif(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceAntiWord(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceMedia(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceBadword(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            antiTagAdminEnforce(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceGroupLink(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceForward(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceContact(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            antichannelEnforce(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            antiTagMemEnforce(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060).catch(() => {});
            enforceGroupStatus(_0x47707d, _0x1f86eb, _0x5ef235).catch(() => {});
            const _0x3646e1 = _0x342a1b(_0x5ef235);
            const _0x57cd95 = _0x47707d.user && _0x47707d.user.id ? _0x47707d.user.id.replace(/:[0-9]+@/, "@") : "";
            antibotEnforcer(_0x47707d, _0x1f86eb, _0x5ef235, _0x59b060, _0x3646e1, _0x11fbd0, _0x57cd95).catch(() => {});
          }
        }
        const _0x267611 = getBody(_0x1f86eb);
        const _0x1617b1 = getMsgType(_0x1f86eb);
        let _0x12cd82 = getQuoted(_0x1f86eb);
        const _0x1c1516 = getMentions(_0x1f86eb);
        if (!_0x12cd82) {
          const _0x4291d2 = _0x1f86eb.message || {};
          const _0x514059 = Boolean(_0x4291d2.imageMessage || _0x4291d2.videoMessage || _0x4291d2.audioMessage || _0x4291d2.documentMessage);
          if (_0x514059 && _0x267611 && _0x267611.trim()) {
            _0x12cd82 = {
              message: _0x1f86eb.message,
              sender: _0x59b060,
              stanzaId: _0x1f86eb.key && _0x1f86eb.key.id,
              synthetic: true
            };
          }
        }
        let _0x878f19 = "text";
        let _0x49ed52 = _0x267611 || "";
        if (_0x1617b1 === "imageMessage") {
          _0x878f19 = "photo";
          _0x49ed52 = _0x1f86eb.message.imageMessage && _0x1f86eb.message.imageMessage.caption || "[Photo]";
        } else if (_0x1617b1 === "videoMessage") {
          _0x878f19 = "video";
          _0x49ed52 = _0x1f86eb.message.videoMessage && _0x1f86eb.message.videoMessage.caption || "[Video]";
        } else if (_0x1617b1 === "audioMessage") {
          _0x878f19 = "audio";
          _0x49ed52 = _0x1f86eb.message.audioMessage && _0x1f86eb.message.audioMessage.ptt ? "[Voice Note]" : "[Audio]";
        } else if (_0x1617b1 === "stickerMessage") {
          _0x878f19 = "sticker";
          _0x49ed52 = "[Sticker]";
        } else if (_0x1617b1 === "documentMessage") {
          _0x878f19 = "document";
          _0x49ed52 = _0x1f86eb.message.documentMessage && _0x1f86eb.message.documentMessage.caption || "[Document]";
        } else if (_0x1617b1 === "contactMessage") {
          _0x878f19 = "contact";
          _0x49ed52 = "[Contact Card]";
        } else if (_0x1617b1 === "locationMessage") {
          _0x878f19 = "location";
          _0x49ed52 = "[Location]";
        } else if (_0x1617b1 === "pollCreationMessage" || _0x1617b1 === "pollUpdateMessage") {
          _0x878f19 = "poll";
          _0x49ed52 = "[Poll]";
        } else if (_0x1617b1 === "reactionMessage") {
          _0x878f19 = "reaction";
          _0x49ed52 = "[Reaction]";
        } else if (_0x1617b1 === "extendedTextMessage") {
          _0x878f19 = "text";
          _0x49ed52 = _0x267611 || "[Text]";
        } else if (_0x1617b1 === "conversation") {
          _0x878f19 = "text";
          _0x49ed52 = _0x267611 || "[Text]";
        } else {
          _0x878f19 = "unknown";
          _0x49ed52 = "[" + _0x1617b1 + "]";
        }
        if (_0x49ed52.length > 100) {
          _0x49ed52 = _0x49ed52.substring(0, 97) + "...";
        }
        if (!_0x1368aa) {
          logger.message({
            type: _0x878f19,
            sender: _0x534435,
            name: _0x1f86eb.pushName || "Unknown",
            chatId: _0x5ef235,
            message: _0x49ed52,
            isCommand: false
          });
        }
        if (isBotIgnored(_0x5ef235)) {
          if (antideleteScope.shouldSave(_0x5ef235, _0x30208f)) {
            saveMessage(_0x1f86eb, _0x59b060, _0x5ef235).catch(() => {});
          }
          if (isSudo(_0x59b060, _0x30208f)) {
            const _0x5e3624 = getPrefix();
            const _0x32380b = isNoPrefixMode();
            const _0x42061b = _0x32380b ? (_0x267611.trim().split(/\s+/)[0] || "").toLowerCase() : _0x267611.startsWith(_0x5e3624) ? (_0x267611.slice(_0x5e3624.length).trim().split(/\s+/)[0] || "").toLowerCase() : null;
            if (_0x42061b === "remignorelist" && _0x2899e0.remignorelist) {
              const _0x927a88 = _0x32380b ? _0x267611.trim().split(/\s+/).slice(1) : _0x267611.slice(_0x5e3624.length).trim().split(/\s+/).slice(1);
              const _0x21db7a = {
                sock: _0x47707d,
                msg: _0x1f86eb,
                jid: _0x5ef235,
                sender: _0x59b060,
                senderNum: _0x534435,
                args: _0x927a88,
                body: _0x267611,
                command: "remignorelist",
                quoted: _0x12cd82,
                mentions: _0x1c1516,
                fromGroup: _0x30208f,
                fromMe: _0x1368aa,
                isOwner: _0xd7dd26(_0x59b060),
                isSudo: isSudo(_0x59b060, _0x30208f),
                isMaster: _0x1109a5.isMaster || false,
                manager: _0x1109a5.manager || null,
                groupSettings: _0x30208f ? _0x342a1b(_0x5ef235) : {},
                prefix: _0x5e3624,
                reply: _0x34fe8d => sendReply(_0x47707d, _0x5ef235, typeof _0x34fe8d === "string" ? {
                  text: _0x34fe8d
                } : _0x34fe8d, _0x1f86eb),
                sendMsg: _0x4313a7 => _0x47707d.sendMessage(_0x5ef235, _0x4313a7),
                simulatePresence: () => {},
                react: _0x296726 => _0x47707d.sendMessage(_0x5ef235, {
                  react: {
                    text: _0x296726,
                    key: _0x1f86eb.key
                  }
                })
              };
              try {
                await _0x2899e0.remignorelist(_0x21db7a);
              } catch (_0x7ff43b) {}
            }
          }
          continue;
        }
        if (!_0x1368aa) {
          runPresenceFlex(_0x47707d, _0x5ef235, _0x30208f);
        }
        if (_0x267611.trim() === "~prefix") {
          const _0x34d601 = _0xd7dd26(_0x59b060) || isSudo(_0x59b060, _0x30208f);
          if (_0x34d601) {
            const _0x979ef0 = getPrefix();
            try {
              await _0x47707d.sendMessage(_0x5ef235, {
                text: "🔑 *Current Prefix:* `" + (_0x979ef0 === "" || _0x979ef0 === "none" ? "none (sigma mode 🗿)" : _0x979ef0) + "`"
              }, {
                quoted: _0x1f86eb
              });
            } catch (_0x20a3ea) {}
          }
          continue;
        }
        if (_0x1368aa && _0x12cd82 && !_0x12cd82.synthetic) {
          const _0x327d8a = _0x1f86eb.message && _0x1f86eb.message.extendedTextMessage && _0x1f86eb.message.extendedTextMessage.contextInfo ? _0x1f86eb.message.extendedTextMessage.contextInfo.remoteJid : null;
          if (_0x327d8a === "status@broadcast") {
            const _0x30f828 = getPrefix();
            const _0x28ca51 = isNoPrefixMode();
            const _0x3ae6d3 = _0x267611.trim();
            let _0x41b688 = null;
            let _0x3ff3d4 = [];
            if (_0x28ca51) {
              const _0x2a3205 = _0x3ae6d3.split(/\s+/);
              _0x41b688 = (_0x2a3205.shift() || "").toLowerCase();
              _0x3ff3d4 = _0x2a3205;
            } else if (_0x3ae6d3.startsWith(_0x30f828)) {
              const _0xfc4bf6 = _0x3ae6d3.slice(_0x30f828.length).trim().split(/\s+/);
              _0x41b688 = (_0xfc4bf6.shift() || "").toLowerCase();
              _0x3ff3d4 = _0xfc4bf6;
            }
            if (_0x41b688 && _0x2899e0[_0x41b688]) {
              const _0x198ff4 = {
                sock: _0x47707d,
                msg: _0x1f86eb,
                jid: _0x5ef235,
                sender: _0x59b060,
                senderNum: _0x534435,
                args: _0x3ff3d4,
                body: _0x3ae6d3,
                command: _0x41b688,
                quoted: _0x12cd82,
                mentions: _0x1c1516,
                fromGroup: false,
                fromMe: true,
                isOwner: true,
                isSudo: true,
                isMaster: _0x1109a5.isMaster || false,
                manager: _0x1109a5.manager || null,
                groupSettings: {},
                prefix: _0x30f828,
                reply: _0x196bd5 => sendReply(_0x47707d, _0x5ef235, typeof _0x196bd5 === "string" ? {
                  text: _0x196bd5
                } : _0x196bd5, _0x1f86eb),
                sendMsg: _0x5d8b7d => _0x47707d.sendMessage(_0x5ef235, _0x5d8b7d),
                simulatePresence: () => {},
                react: _0x535f3c => _0x47707d.sendMessage(_0x5ef235, {
                  react: {
                    text: _0x535f3c,
                    key: _0x1f86eb.key
                  }
                })
              };
              try {
                await _0x2899e0[_0x41b688](_0x198ff4);
              } catch (_0x127605) {
                logger.error("Status command error [" + _0x41b688 + "]: " + _0x127605.message);
              }
            } else {
              const _0xe94bbc = _0x2899e0.save2;
              if (_0xe94bbc) {
                try {
                  await _0xe94bbc({
                    sock: _0x47707d,
                    msg: _0x1f86eb,
                    jid: _0x5ef235,
                    sender: _0x59b060,
                    senderNum: _0x534435,
                    command: "save2",
                    args: [],
                    body: _0x3ae6d3,
                    quoted: _0x12cd82,
                    mentions: _0x1c1516,
                    fromGroup: false,
                    fromMe: true,
                    isOwner: true,
                    isSudo: true,
                    isMaster: _0x1109a5.isMaster || false,
                    manager: _0x1109a5.manager || null,
                    groupSettings: {},
                    prefix: getPrefix(),
                    reply: _0x35145a => sendReply(_0x47707d, _0x5ef235, typeof _0x35145a === "string" ? {
                      text: _0x35145a
                    } : _0x35145a, _0x1f86eb),
                    sendMsg: _0x421752 => _0x47707d.sendMessage(_0x5ef235, _0x421752),
                    simulatePresence: () => {},
                    react: _0x391c06 => _0x47707d.sendMessage(_0x5ef235, {
                      react: {
                        text: _0x391c06,
                        key: _0x1f86eb.key
                      }
                    })
                  });
                } catch (_0x2fe975) {
                  logger.error("Auto save2 error: " + _0x2fe975.message);
                }
              }
            }
            continue;
          }
        }
        if (_0x1368aa && _0xd7dd26(_0x59b060) && _0x12cd82 && !_0x12cd82.synthetic && isQuotedViewOnce(_0x12cd82.message)) {
          const _0x1ec002 = _0x267611.trim();
          if (isCleanEmojiOnly(_0x1ec002)) {
            try {
              const _0xd94ca5 = _0x2899e0.vv2 || _0x2899e0.vv;
              if (_0xd94ca5) {
                await _0xd94ca5({
                  sock: _0x47707d,
                  msg: _0x1f86eb,
                  jid: _0x5ef235,
                  sender: _0x59b060,
                  senderNum: _0x534435,
                  quoted: _0x12cd82,
                  command: "vv2",
                  args: [],
                  body: _0x1ec002,
                  fromGroup: _0x30208f,
                  fromMe: _0x1368aa,
                  isOwner: true,
                  isSudo: true,
                  isMaster: _0x1109a5.isMaster || false,
                  manager: _0x1109a5.manager || null,
                  groupSettings: {},
                  prefix: getPrefix(),
                  reply: () => {},
                  sendMsg: _0x4102fa => _0x47707d.sendMessage(_0x5ef235, _0x4102fa),
                  simulatePresence: () => {},
                  react: _0x3f186c => _0x47707d.sendMessage(_0x5ef235, {
                    react: {
                      text: _0x3f186c,
                      key: _0x1f86eb.key
                    }
                  })
                });
              }
            } catch (_0x2479b3) {
              logger.error("Emoji VO trigger error: " + _0x2479b3.message);
            }
            continue;
          }
        }
        if (_0x267611.trim().startsWith("> ")) {
          const _0x139459 = _0xd7dd26(_0x59b060) && _0x1109a5.isMaster;
          if (!_0x139459) {
            continue;
          }
          const _0x390424 = _0x267611.trim().slice(2).trim();
          if (!_0x390424) {
            continue;
          }
          exec(_0x390424, {
            timeout: 15000,
            maxBuffer: 524288
          }, async (_0xd8ad63, _0x1f5f91, _0x30ad73) => {
            const _0x1db162 = (_0x1f5f91 || "") + (_0x30ad73 || "");
            try {
              if (_0x1db162.trim()) {
                await _0x47707d.sendMessage(_0x5ef235, {
                  text: "```\n" + _0x1db162.trim().slice(0, 3500) + "\n```"
                }, {
                  quoted: _0x1f86eb
                });
              } else if (_0xd8ad63) {
                await _0x47707d.sendMessage(_0x5ef235, {
                  text: "❌ _Error:_ \n```\n" + _0xd8ad63.message.slice(0, 500) + "\n```"
                }, {
                  quoted: _0x1f86eb
                });
              } else {
                await _0x47707d.sendMessage(_0x5ef235, {
                  text: "✅ _Executed!_"
                }, {
                  quoted: _0x1f86eb
                });
              }
            } catch (_0x4fd73f) {}
          });
          continue;
        }
        if (canUseCommands({
          mode: config.mode || defaults.mode,
          fromGroup: _0x30208f,
          sender: _0x59b060,
          fromMe: _0x1368aa,
          senderNum: _0x534435
        })) {
          const {
            runEmojiCommand: _0x1e1253
          } = require("./lib/emojiCommand");
          const _0x4c256c = {
            sock: _0x47707d,
            msg: _0x1f86eb,
            jid: _0x5ef235,
            sender: _0x59b060,
            senderNum: _0x534435,
            args: [],
            body: _0x267611,
            command: "",
            quoted: _0x12cd82,
            mentions: _0x1c1516,
            fromGroup: _0x30208f,
            fromMe: _0x1368aa,
            isOwner: _0xd7dd26(_0x59b060),
            isSudo: isSudo(_0x59b060, _0x30208f),
            isMaster: _0x1109a5.isMaster || false,
            manager: _0x1109a5.manager || null,
            groupSettings: _0x30208f ? _0x342a1b(_0x5ef235) : {},
            prefix: getPrefix(),
            commands: _0x2899e0,
            reply: _0x230eea => sendReply(_0x47707d, _0x5ef235, typeof _0x230eea === "string" ? {
              text: _0x230eea
            } : _0x230eea, _0x1f86eb),
            sendMsg: _0x1580d2 => _0x47707d.sendMessage(_0x5ef235, _0x1580d2),
            simulatePresence: () => {},
            react: _0x252bdc => _0x47707d.sendMessage(_0x5ef235, {
              react: {
                text: _0x252bdc,
                key: _0x1f86eb.key
              }
            })
          };
          const _0x249781 = await _0x1e1253(_0x47707d, _0x1f86eb, _0x4c256c, _0x2899e0);
          if (_0x249781) {
            continue;
          }
        }
        if (_0x267611) {
          const {
            isValidPhrase: _0x53e9e6,
            getPhraseCommand: _0x3f6384
          } = require("./lib/phraseCmd");
          const _0x45a1b9 = _0x267611.trim().split(/\s+/)[0] || "";
          if (_0x53e9e6(_0x45a1b9)) {
            const _0x1866b1 = _0x45a1b9.toLowerCase();
            const _0x15d774 = _0x3f6384(_0x1866b1);
            if (_0x15d774 && _0x2899e0[_0x15d774]) {
              const _0x3a7eb4 = _0x267611.trim().split(/\s+/).slice(1);
              const _0x233e78 = {
                sock: _0x47707d,
                msg: _0x1f86eb,
                jid: _0x5ef235,
                sender: _0x59b060,
                senderNum: _0x534435,
                args: _0x3a7eb4,
                body: _0x15d774 + " " + _0x3a7eb4.join(" "),
                command: _0x15d774,
                quoted: _0x12cd82,
                mentions: _0x1c1516,
                fromGroup: _0x30208f,
                fromMe: _0x1368aa,
                isOwner: _0xd7dd26(_0x59b060),
                isSudo: isSudo(_0x59b060, _0x30208f),
                isMaster: _0x1109a5.isMaster || false,
                manager: _0x1109a5.manager || null,
                groupSettings: _0x30208f ? _0x342a1b(_0x5ef235) : {},
                prefix: getPrefix(),
                commands: _0x2899e0,
                reply: _0x7ba51e => sendReply(_0x47707d, _0x5ef235, typeof _0x7ba51e === "string" ? {
                  text: _0x7ba51e
                } : _0x7ba51e, _0x1f86eb),
                sendMsg: _0x2ec27f => _0x47707d.sendMessage(_0x5ef235, _0x2ec27f),
                simulatePresence: () => {},
                react: _0x2bac3a => _0x47707d.sendMessage(_0x5ef235, {
                  react: {
                    text: _0x2bac3a,
                    key: _0x1f86eb.key
                  }
                })
              };
              await _0x2899e0[_0x15d774](_0x233e78);
              continue;
            }
          }
        }
        if (_0x1f86eb.message && _0x1f86eb.message.stickerMessage) {
          try {
            const {
              getStickerSha: _0x1ee72e,
              findCommandBySha: _0x430426
            } = require("./lib/stickerCmdHelper");
            const _0x22d227 = _0x1ee72e(_0x1f86eb);
            if (_0x22d227) {
              const _0x3bf6c9 = _0x430426(_0x22d227);
              if (_0x3bf6c9 && _0x2899e0[_0x3bf6c9]) {
                const _0x20ca9e = {
                  sock: _0x47707d,
                  msg: _0x1f86eb,
                  jid: _0x5ef235,
                  sender: _0x59b060,
                  senderNum: _0x534435,
                  args: [],
                  body: _0x3bf6c9,
                  command: _0x3bf6c9,
                  quoted: _0x12cd82,
                  mentions: _0x1c1516,
                  fromGroup: _0x30208f,
                  fromMe: _0x1368aa,
                  isOwner: _0xd7dd26(_0x59b060),
                  isSudo: isSudo(_0x59b060, _0x30208f),
                  isMaster: _0x1109a5.isMaster || false,
                  manager: _0x1109a5.manager || null,
                  groupSettings: _0x30208f ? _0x342a1b(_0x5ef235) : {},
                  prefix: getPrefix(),
                  reply: _0x18797b => sendReply(_0x47707d, _0x5ef235, typeof _0x18797b === "string" ? {
                    text: _0x18797b
                  } : _0x18797b, _0x1f86eb),
                  sendMsg: _0x4e2a2d => _0x47707d.sendMessage(_0x5ef235, _0x4e2a2d),
                  simulatePresence: () => {},
                  react: _0x3e3163 => _0x47707d.sendMessage(_0x5ef235, {
                    react: {
                      text: _0x3e3163,
                      key: _0x1f86eb.key
                    }
                  })
                };
                if (canUseCommands({
                  mode: config.mode || defaults.mode,
                  fromGroup: _0x30208f,
                  sender: _0x59b060,
                  fromMe: _0x1368aa,
                  senderNum: _0x534435
                })) {
                  await _0x2899e0[_0x3bf6c9](_0x20ca9e);
                  // Continue through the message pipeline so automatic sticker replies
                  // can still run after a registered sticker command is dispatched.
                }
              }
            }
          } catch (_0x17ad3c) {
            logger.error("StickerCmd detection error: " + _0x17ad3c.message);
          }
        }
        // Reply to incoming stickers with one random sticker from the saved collection.
        // Never reply to our own messages, and skip groups where anti-sticker moderation is enabled.
        if (!_0x1368aa && _0x1f86eb.message && _0x1f86eb.message.stickerMessage) {
          const _0xautoStickerMessageId = _0x1f86eb.key && _0x1f86eb.key.id;
          const _0xautoStickerKey = _0xautoStickerMessageId ? _0x5ef235 + ":" + _0xautoStickerMessageId : null;
          if (_0xautoStickerKey && !autoStickerReplies.has(_0xautoStickerKey)) {
            autoStickerReplies.add(_0xautoStickerKey);
            if (autoStickerReplies.size > 500) {
              autoStickerReplies.delete(autoStickerReplies.values().next().value);
            }
            try {
              const _0xautoGroupSettings = _0x30208f ? _0x342a1b(_0x5ef235) : {};
              if (!_0xautoGroupSettings.antisticker) {
                // Use the same saved-sticker mappings and directory as the sticker-command manager.
                // This keeps automatic replies aligned with the files actually registered by the bot.
                const {
                  listMappings: _0xlistSavedStickerMappings,
                  getStickerDir: _0xgetSavedStickerDir
                } = require("./lib/stickerCmdHelper");
                const _0xautoStickerDir = _0xgetSavedStickerDir();
                const _0xautoStickerFiles = _0xlistSavedStickerMappings()
                  .map(_0xmapping => path.join(_0xautoStickerDir, _0xmapping.file))
                  .filter(_0xfile => fs.existsSync(_0xfile));
                if (_0xautoStickerFiles.length) {
                  const _0xautoStickerFile = _0xautoStickerFiles[Math.floor(Math.random() * _0xautoStickerFiles.length)];
                  const _0xautoStickerBuffer = fs.readFileSync(_0xautoStickerFile);
                  logger.info("[AUTO-STICKER] attempting send", {
                    chat: _0x5ef235,
                    sourceMessageId: _0xautoStickerMessageId,
                    file: path.basename(_0xautoStickerFile),
                    bytes: _0xautoStickerBuffer.length
                  });
                  const _0xautoStickerResult = await _0x47707d.sendMessage(_0x5ef235, {
                    sticker: _0xautoStickerBuffer
                  }, {
                    quoted: _0x1f86eb
                  });
                  logger.info("[AUTO-STICKER] sendMessage resolved", {
                    chat: _0x5ef235,
                    sourceMessageId: _0xautoStickerMessageId,
                    returnedMessageId: _0xautoStickerResult?.key?.id || null,
                    returnedRemoteJid: _0xautoStickerResult?.key?.remoteJid || null
                  });
                } else {
                  logger.warn("Auto sticker reply skipped: saved sticker collection is empty.", {
                    chat: _0x5ef235,
                    registeredMappings: _0xlistSavedStickerMappings().length,
                    stickerDir: _0xautoStickerDir
                  });
                }
              }
            } catch (_0xautoStickerError) {
              logger.error("Auto sticker reply error: " + _0xautoStickerError.message);
            }
          }
        }
        if (_0x1368aa) {
          const _0x10a457 = isNoPrefixMode();
          if (!_0x10a457 && !_0x267611.startsWith(getPrefix())) {
            continue;
          }
          if (_0x10a457) {
            const _0x49d50b = _0x267611.trim().split(/\s+/)[0];
            if (!_0x49d50b || !_0x2899e0[_0x49d50b.toLowerCase()]) {
              continue;
            }
          }
        }
        if (!_0x1368aa && !_0xd7dd26(_0x59b060)) {
          setImmediate(async () => {
            try {
              const _0x4811b8 = reactEngine.pickEmoji(_0x5ef235, _0x30208f);
              if (_0x4811b8) {
                await _0x47707d.sendMessage(_0x5ef235, {
                  react: {
                    text: _0x4811b8,
                    key: _0x1f86eb.key
                  }
                });
              }
            } catch (_0x387a11) {}
          });
        }
        const _0x4e6e5d = config.autoRead ?? defaults.autoRead ?? "off";
        if (inScope(_0x4e6e5d, _0x30208f)) {
          try {
            await _0x47707d.readMessages([_0x1f86eb.key]);
          } catch (_0x3ce3d5) {}
        }
        if (antideleteScope.shouldSave(_0x5ef235, _0x30208f)) {
          saveMessage(_0x1f86eb, _0x59b060, _0x5ef235).catch(() => {});
        }
        const _0x37abb0 = config.antiedit ?? defaults.antiedit ?? false;
        if (_0x37abb0 && _0x267611 && _0x267611.trim() && _0x1f86eb.key && _0x1f86eb.key.id) {
          antieditStore.store({
            id: _0x1f86eb.key.id,
            remote_jid: _0x5ef235,
            sender: _0x59b060,
            push_name: _0x1f86eb.pushName || "",
            body: _0x267611.trim(),
            secret: _0x1f86eb.message && _0x1f86eb.message.messageContextInfo && _0x1f86eb.message.messageContextInfo.messageSecret || null,
            timestamp: _0x1f86eb.messageTimestamp ? Number(_0x1f86eb.messageTimestamp) * 1000 : Date.now()
          }).catch(() => {});
        }
        if (!_0x1368aa && isSudo(_0x59b060, _0x30208f)) {
          learnAlias(_0x59b060, _0x534435, true, false);
        }
        if (_0x30208f && isCounterActive(_0x5ef235)) {
          const _0x49a6b0 = await isBotAdmin(_0x47707d, _0x5ef235).catch(() => false);
          if (!_0x49a6b0) {
            pauseAndClear(_0x5ef235);
          } else {
            incrementCount(_0x5ef235, _0x59b060);
          }
        }
        const {
          handleChatbot: _0x5e5516
        } = require("./lib/chatbotEngine");
        const _0x1cc180 = {
          sock: _0x47707d,
          msg: _0x1f86eb,
          jid: _0x5ef235,
          body: _0x267611,
          sender: _0x59b060,
          senderNum: _0x534435,
          fromMe: _0x1368aa,
          fromGroup: _0x30208f,
          commands: _0x2899e0,
          isOwner: _0xd7dd26(_0x59b060),
          isSudo: isSudo(_0x59b060, _0x30208f),
          prefix: getPrefix(),
          config: config,
          defaults: defaults,
          quoted: _0x12cd82,
          mentions: _0x1c1516
        };
        const _0x10f416 = await _0x5e5516(_0x1cc180);
        if (_0x10f416) {
          continue;
        }
        const _0x52450c = getPrefix();
        const _0x4915df = isNoPrefixMode();
        if (!_0x4915df && !_0x267611.startsWith(_0x52450c)) {
          continue;
        }
        const _0x57429b = _0x4915df ? _0x267611.trim().split(/\s+/) : _0x267611.slice(_0x52450c.length).trim().split(/\s+/);
        const _0x1902aa = _0x57429b.slice();
        const _0x5e6f3a = (_0x1902aa.shift() || "").toLowerCase();
        if (!_0x5e6f3a) {
          continue;
        }
        if (_0x5e6f3a && !_0x2899e0[_0x5e6f3a]) {
          const {
            isValidPhrase: _0x53ae67,
            getPhraseCommand: _0x50a653
          } = require("./lib/phraseCmd");
          if (_0x53ae67(_0x5e6f3a)) {
            const _0x438ae6 = _0x50a653(_0x5e6f3a.toLowerCase());
            if (_0x438ae6 && _0x2899e0[_0x438ae6]) {
              const _0x18d75d = {
                sock: _0x47707d,
                msg: _0x1f86eb,
                jid: _0x5ef235,
                sender: _0x59b060,
                senderNum: _0x534435,
                args: _0x1902aa,
                body: _0x438ae6 + " " + _0x1902aa.join(" "),
                command: _0x438ae6,
                quoted: _0x12cd82,
                mentions: _0x1c1516,
                fromGroup: _0x30208f,
                fromMe: _0x1368aa,
                isOwner: _0xd7dd26(_0x59b060),
                isSudo: isSudo(_0x59b060, _0x30208f),
                isMaster: _0x1109a5.isMaster || false,
                manager: _0x1109a5.manager || null,
                groupSettings: _0x30208f ? _0x342a1b(_0x5ef235) : {},
                prefix: getPrefix(),
                commands: _0x2899e0,
                reply: _0x1c5f4b => sendReply(_0x47707d, _0x5ef235, typeof _0x1c5f4b === "string" ? {
                  text: _0x1c5f4b
                } : _0x1c5f4b, _0x1f86eb),
                sendMsg: _0x2e784d => _0x47707d.sendMessage(_0x5ef235, _0x2e784d),
                simulatePresence: () => {},
                react: _0x118b19 => _0x47707d.sendMessage(_0x5ef235, {
                  react: {
                    text: _0x118b19,
                    key: _0x1f86eb.key
                  }
                })
              };
              try {
                await _0x2899e0[_0x438ae6](_0x18d75d);
              } catch (_0x4666e3) {
                logger.error("Command error [" + _0x438ae6 + "]:", _0x4666e3.message);
              }
              continue;
            }
          }
          if (LOOKS_LIKE_COMMAND.test(_0x5e6f3a) && !_0x4915df && canUseCommands({
            mode: config.mode || defaults.mode,
            fromGroup: _0x30208f,
            sender: _0x59b060,
            fromMe: _0x1368aa,
            senderNum: _0x534435
          })) {
            const _0x138a10 = getCommandSuggestions(_0x5e6f3a, Object.keys(_0x2899e0), 3);
            if (_0x138a10.length) {
              const _0x19cee7 = _0x4915df ? "" : _0x52450c;
              const _0x219180 = _0x138a10.map(_0x3e4672 => "*" + _0x19cee7 + _0x3e4672 + "*").join("\n");
              await sendReply(_0x47707d, _0x5ef235, {
                text: "❌ Command *" + _0x5e6f3a + "* not found.\n\nDid you mean:\n" + _0x219180
              }, _0x1f86eb);
            }
          }
        }
        if (!_0x5e6f3a || !_0x2899e0[_0x5e6f3a]) {
          continue;
        }
        if (!canUseCommands({
          mode: config.mode || defaults.mode,
          fromGroup: _0x30208f,
          sender: _0x59b060,
          fromMe: _0x1368aa,
          senderNum: _0x534435
        })) {
          continue;
        }
        const _0x39f6ae = await checkPermission(_0x5e6f3a, {
          sock: _0x47707d,
          jid: _0x5ef235,
          sender: _0x59b060,
          fromGroup: _0x30208f,
          isOwner: _0xd7dd26(_0x59b060),
          isSudo: isSudo(_0x59b060, _0x30208f)
        });
        if (!_0x39f6ae.allowed) {
          await _0x47707d.sendMessage(_0x5ef235, {
            text: _0x39f6ae.message
          }, {
            quoted: _0x1f86eb
          });
          continue;
        }
        if (!_0xd7dd26(_0x59b060)) {
          const _0x2f624e = _0x534435 + ":" + _0x5e6f3a;
          const _0x4baaa6 = _0x170d94.get(_0x2f624e) || 0;
          const _0x1c7a97 = Date.now();
          if (_0x1c7a97 - _0x4baaa6 < _0x43a74c) {
            const _0x7c161d = ((_0x43a74c - (_0x1c7a97 - _0x4baaa6)) / 1000).toFixed(1);
            try {
              await _0x47707d.sendMessage(_0x5ef235, {
                text: "⏳ Please wait *" + _0x7c161d + "s* before using this command again."
              }, {
                quoted: _0x1f86eb
              });
            } catch (_0x310cb4) {}
            continue;
          }
          _0x170d94.set(_0x2f624e, _0x1c7a97);
        }
        const _0x37c2f8 = _0x30208f ? _0x342a1b(_0x5ef235) : {};
        const _0x1a4d3a = {
          sock: _0x47707d,
          msg: _0x1f86eb,
          jid: _0x5ef235,
          sender: _0x59b060,
          senderNum: _0x534435,
          args: _0x1902aa,
          body: _0x267611,
          command: _0x5e6f3a,
          quoted: _0x12cd82,
          mentions: _0x1c1516,
          fromGroup: _0x30208f,
          fromMe: _0x1368aa,
          isOwner: _0xd7dd26(_0x59b060),
          isSudo: isSudo(_0x59b060, _0x30208f),
          isMaster: _0x1109a5.isMaster || false,
          manager: _0x1109a5.manager || null,
          groupSettings: _0x37c2f8,
          prefix: _0x52450c,
          reply: _0x2f7295 => sendReply(_0x47707d, _0x5ef235, typeof _0x2f7295 === "string" ? {
            text: _0x2f7295
          } : _0x2f7295, _0x1f86eb),
          sendMsg: _0x356434 => _0x47707d.sendMessage(_0x5ef235, _0x356434),
          simulatePresence: () => {},
          react: _0xf39797 => _0x47707d.sendMessage(_0x5ef235, {
            react: {
              text: _0xf39797,
              key: _0x1f86eb.key
            }
          })
        };
        if (_0x2899e0[_0x5e6f3a]) {
          if (!_0x1368aa) {
            logger.message({
              type: "command",
              sender: _0x534435,
              name: _0x1f86eb.pushName || "Unknown",
              chatId: _0x5ef235,
              message: (_0x4915df ? "" : _0x52450c) + _0x5e6f3a + " " + _0x1902aa.join(" "),
              isCommand: true
            });
          }
          try {
            await _0x2899e0[_0x5e6f3a](_0x1a4d3a);
          } catch (_0x5cdf39) {
            logger.error("Command error [" + _0x5e6f3a + "]: " + _0x5cdf39.message);
            try {
              await _0x1a4d3a.reply("❌ *Error running command:* " + _0x5e6f3a + "\n_" + _0x5cdf39.message + "_");
            } catch (_0x2aa469) {}
          }
        }
      } catch (_0x17cb91) {
        logger.error("Message processing error: " + _0x17cb91.message);
      }
    }
  }));
  logger.success("✅ DIFASI BOT Online 🟢❇️");
};