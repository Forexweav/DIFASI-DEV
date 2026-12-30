const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const path = require("path");
const fs = require("fs");
const config = require("../config");
const defaults = require("../defaults");
const {
  get
} = require("./configContext");
const logger = require("./logger");
const RATE_LIMIT_MS = 30000;
const recentlySentStore = new Map();
function getRecentlySentMap() {
  const _0x264550 = get().baseDir || path.join(__dirname, "..");
  if (!recentlySentStore.has(_0x264550)) {
    recentlySentStore.set(_0x264550, new Map());
  }
  return recentlySentStore.get(_0x264550);
}
const extractBody = _0x1cdfd2 => {
  const _0x4d5298 = _0x1cdfd2.message;
  if (!_0x4d5298) {
    return "";
  }
  return _0x4d5298.conversation || _0x4d5298.extendedTextMessage?.text || _0x4d5298.imageMessage?.caption || _0x4d5298.videoMessage?.caption || _0x4d5298.documentMessage?.caption || "";
};
const getMediaType = _0x48d611 => {
  const _0x16b39e = _0x48d611.message;
  if (!_0x16b39e) {
    return null;
  }
  if (_0x16b39e.imageMessage) {
    return "image";
  }
  if (_0x16b39e.videoMessage) {
    return "video";
  }
  if (_0x16b39e.audioMessage) {
    return "audio";
  }
  if (_0x16b39e.stickerMessage) {
    return "sticker";
  }
  return null;
};
const passesFilter = (_0x3d0a5d, _0x2aa0b1, _0x533497, _0x34eb5d) => {
  const _0x98e47e = _0x3d0a5d.replace("@s.whatsapp.net", "").replace("@lid", "").replace(/:[0-9]+@/, "").trim();
  switch (_0x533497) {
    case "all":
      return true;
    case "contacts":
      // pushName is not proof that a sender is in the saved contacts list.
      return false;
    case "group":
      return false;
    case "numbers":
      {
        if (!_0x34eb5d || !_0x34eb5d.length) {
          return false;
        }
        return _0x34eb5d.some(_0x27a744 => _0x27a744.replace(/[^0-9]/g, "") === _0x98e47e.replace(/[^0-9]/g, ""));
      }
    default:
      return false;
  }
};
const handleAutoSaveStatus = async (_0x47982e, _0x2dd08b, _0x15fe32) => {
  try {
    const _0x4b859d = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
    const _0x36bd09 = config.autoSaveStatusNumbers ?? defaults.autoSaveStatusNumbers ?? [];
    if (!_0x4b859d || _0x4b859d === "off") {
      return;
    }
    const _0x1f0666 = _0x2dd08b.pushName || null;
    const _0x5c0d99 = _0x15fe32.replace("@s.whatsapp.net", "").replace("@lid", "").replace(/:[0-9]+@/, "").trim();
    if (!passesFilter(_0x15fe32, _0x1f0666, _0x4b859d, _0x36bd09)) {
      return;
    }
    const _0x1f91df = getRecentlySentMap();
    const _0xstatusMessageId = _0x2dd08b.key && _0x2dd08b.key.id;
    const _0xdedupeKey = _0xstatusMessageId
      ? _0x5c0d99 + ":" + _0xstatusMessageId
      : _0x5c0d99 + ":" + String(_0x2dd08b.messageTimestamp || "");
    const _0x2bf398 = _0x1f91df.get(_0xdedupeKey) || 0;
    if (Date.now() - _0x2bf398 < RATE_LIMIT_MS) {
      return;
    }
    _0x1f91df.set(_0xdedupeKey, Date.now());
    const _0x278810 = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
    const _0x47e451 = config.botName || defaults.botName || "DIFASI BOT";
    const _0x1e6853 = getMediaType(_0x2dd08b);
    const _0x5bdd93 = extractBody(_0x2dd08b);
    const _0x4c85f4 = new Date((_0x2dd08b.messageTimestamp || Date.now() / 1000) * 1000).toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      hour12: true
    });
    const _0x5a0f28 = "" + _0x47e451 + " 🤖*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ *🤖 ┃ 📸 *AUTO SAVED STATUS*\n┃\n┃ 👤 *From:* " + (_0x1f0666 ? "*" + _0x1f0666 + "* " : "") + "+" + _0x5c0d99 + "\n┃ 🕐 *Time:* " + _0x4c85f4 + "\n" + (_0x5bdd93 ? "┃ 💬 *Caption:* " + _0x5bdd93 + "\n" : "") + "╰───────────────━⊷";
    if (!_0x1e6853) {
      if (!_0x5bdd93) {
        return;
      }
      await _0x47982e.sendMessage(_0x278810, {
        text: _0x5a0f28
      });
      logger.info("📸 AutoSave: text status from " + _0x5c0d99);
      return;
    }
    const _0x934d36 = await downloadMediaMessage(_0x2dd08b, "buffer", {}, {
      logger: pino({
        level: "silent"
      })
    });
    if (!_0x934d36 || !_0x934d36.length) {
      return;
    }
    await _0x47982e.sendMessage(_0x278810, {
      text: _0x5a0f28
    });
    const _0x2c8719 = {
      [_0x1e6853]: _0x934d36
    };
    if (_0x5bdd93) {
      _0x2c8719.caption = _0x5bdd93;
    }
    if (_0x1e6853 === "audio") {
      _0x2c8719.ptt = false;
    }
    await _0x47982e.sendMessage(_0x278810, _0x2c8719);
    logger.info("📸 AutoSave: " + _0x1e6853 + " status from " + _0x5c0d99 + " (" + (_0x934d36.length / 1024).toFixed(1) + " KB)");
  } catch (_0x5ad0a8) {
    logger.error("📸 AutoSave error: " + _0x5ad0a8.message);
  }
};
const handleGroupStatusSave = async (_0x33be12, _0x51472d, _0x1a5fff) => {
  try {
    const _0x3b4c31 = config.autoSaveStatus ?? defaults.autoSaveStatus ?? "off";
    if (_0x3b4c31 !== "group" && _0x3b4c31 !== "all") {
      return;
    }
    const _0x1786b7 = _0x1a5fff.replace("@s.whatsapp.net", "").replace("@lid", "").replace(/:[0-9]+@/, "").trim();
    const _0x56c4d2 = getRecentlySentMap();
    const _0x5c2f21 = _0x56c4d2.get("group_" + _0x1786b7) || 0;
    if (Date.now() - _0x5c2f21 < RATE_LIMIT_MS) {
      return;
    }
    _0x56c4d2.set("group_" + _0x1786b7, Date.now());
    const _0x55be6d = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
    const _0x4ddbfc = config.botName || defaults.botName || "DIFASI BOT";
    const _0x5d220e = new Date().toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi",
      hour12: true
    });
    await _0x33be12.sendMessage(_0x55be6d, {
      text: "" + _0x4ddbfc + " 🤖*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ *🤖 ┃ 👥 *GROUP STATUS MENTION*\n┃\n┃ 👤 *From:* +" + _0x1786b7 + "\n┃ 🕐 *Time:* " + _0x5d220e + "\n╰───────────────━⊷"
    });
    logger.info("📸 AutoSave: group mention from " + _0x1786b7);
  } catch (_0x13f791) {
    logger.error("📸 AutoSave group error: " + _0x13f791.message);
  }
};
setInterval(() => {
  const _0x11cced = Date.now();
  for (const _0x16f466 of recentlySentStore.values()) {
    for (const [_0xd322a4, _0x490a43] of _0x16f466.entries()) {
      if (_0x11cced - _0x490a43 > RATE_LIMIT_MS * 2) {
        _0x16f466.delete(_0xd322a4);
      }
    }
  }
}, 3600000);
module.exports = {
  handleAutoSaveStatus: handleAutoSaveStatus,
  handleGroupStatusSave: handleGroupStatusSave
};