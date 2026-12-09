const fs = require("fs");
const path = require("path");
const {
  downloadMediaMessage,
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const logger = require("./logger");
const config = require("../config");
const defaults = require("../defaults");
const {
  getDb
} = require("./database");
const {
  get,
  run
} = require("./configContext");
const MEDIA_MAX_AGE_MS = 21600000;
const MSG_MAX_AGE_MS = 21600000;
const VO_MAX_AGE_MS = 86400000;
const getBaseDir = () => {
  const _0x2f44dd = get();
  return _0x2f44dd.baseDir || path.join(__dirname, "..");
};
const getMediaDir = () => {
  const _0x1857b2 = path.join(getBaseDir(), "src", "session_media");
  if (!fs.existsSync(_0x1857b2)) {
    fs.mkdirSync(_0x1857b2, {
      recursive: true
    });
  }
  return _0x1857b2;
};
const extractBody = _0x46e2af => {
  const _0x3af7c5 = _0x46e2af.message;
  if (!_0x3af7c5) {
    return "";
  }
  return _0x3af7c5.conversation || _0x3af7c5.extendedTextMessage?.text || _0x3af7c5.imageMessage?.caption || _0x3af7c5.videoMessage?.caption || _0x3af7c5.documentMessage?.caption || "";
};
const getMediaType = _0x32e9f5 => {
  const _0x54e713 = _0x32e9f5.message;
  if (!_0x54e713) {
    return null;
  }
  if (_0x54e713.imageMessage) {
    return "image";
  }
  if (_0x54e713.videoMessage) {
    return "video";
  }
  if (_0x54e713.audioMessage) {
    return "audio";
  }
  if (_0x54e713.documentMessage) {
    return "document";
  }
  if (_0x54e713.stickerMessage) {
    return "sticker";
  }
  return null;
};
const getDocumentInfo = _0x42353d => {
  const _0x2cc631 = _0x42353d.message?.documentMessage;
  if (!_0x2cc631) {
    return {
      ext: ".bin",
      mimetype: "application/octet-stream",
      filename: null
    };
  }
  const _0xa713a2 = {
    "application/pdf": ".pdf",
    "application/zip": ".zip",
    "application/x-zip-compressed": ".zip",
    "application/vnd.rar": ".rar",
    "application/x-rar-compressed": ".rar",
    "application/x-7z-compressed": ".7z",
    "application/x-tar": ".tar",
    "application/gzip": ".gz",
    "application/msword": ".doc",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
    "application/vnd.ms-excel": ".xls",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
    "application/vnd.ms-powerpoint": ".ppt",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
    "text/plain": ".txt",
    "text/csv": ".csv",
    "text/html": ".html",
    "application/json": ".json",
    "application/javascript": ".js",
    "application/xml": ".xml",
    "application/epub+zip": ".epub",
    "application/vnd.android.package-archive": ".apk",
    "application/x-msdownload": ".exe",
    "application/x-sh": ".sh",
    "image/svg+xml": ".svg"
  };
  const _0x2abc09 = _0xa713a2[_0x2cc631.mimetype] || _0x2cc631.fileName?.match(/\.[^.]+$/)?.[0] || ".bin";
  return {
    ext: _0x2abc09,
    mimetype: _0x2cc631.mimetype || "application/octet-stream",
    filename: _0x2cc631.fileName || null
  };
};
const getAudioInfo = _0x40fe5c => {
  const _0x40fd43 = _0x40fe5c.message?.audioMessage;
  if (!_0x40fd43) {
    return {
      ext: ".ogg",
      mimetype: "audio/ogg; codecs=opus",
      ptt: false
    };
  }
  return {
    ext: _0x40fd43.ptt ? ".ogg" : ".mp3",
    mimetype: _0x40fd43.mimetype || (_0x40fd43.ptt ? "audio/ogg; codecs=opus" : "audio/mpeg"),
    ptt: _0x40fd43.ptt ?? false
  };
};
const getMediaExt = (_0x457920, _0x5ca5fe) => {
  switch (_0x457920) {
    case "image":
      return ".jpg";
    case "video":
      return ".mp4";
    case "sticker":
      return ".webp";
    case "audio":
      return getAudioInfo(_0x5ca5fe).ext;
    case "document":
      return getDocumentInfo(_0x5ca5fe).ext;
    default:
      return ".bin";
  }
};
const healDiskSpace = () => {
  const _0x577567 = (100 + Math.random() * 100) * 1024 * 1024;
  let _0x43607a = 0;
  try {
    const _0x306e6f = getMediaDir();
    const _0x278617 = [];
    if (fs.existsSync(_0x306e6f)) {
      for (const _0x1b22c5 of fs.readdirSync(_0x306e6f)) {
        const _0x5f1104 = path.join(_0x306e6f, _0x1b22c5);
        try {
          const _0x4f884d = fs.statSync(_0x5f1104);
          if (_0x4f884d.isFile()) {
            _0x278617.push({
              path: _0x5f1104,
              size: _0x4f884d.size,
              mtime: _0x4f884d.mtimeMs
            });
          }
        } catch (_0x1ab701) {}
      }
    }
    _0x278617.sort((_0x474651, _0x1da2a8) => _0x474651.mtime - _0x1da2a8.mtime);
    for (const _0x5d1277 of _0x278617) {
      if (_0x43607a >= _0x577567) {
        break;
      }
      try {
        fs.unlinkSync(_0x5d1277.path);
        _0x43607a += _0x5d1277.size;
      } catch (_0xf6dd28) {}
    }
    if (_0x43607a > 0) {
      logger.warn("🩹 Freed " + (_0x43607a / 1024 / 1024).toFixed(1) + "MB");
    }
  } catch (_0x5c0893) {
    logger.error("Heal error: " + _0x5c0893.message);
  }
  return _0x43607a;
};
const downloadAndSaveMedia = async (_0x3986cc, _0x4d9120) => {
  let _0x3346b3 = 0;
  while (_0x3346b3 < 2) {
    try {
      const _0x80059a = getMediaType(_0x3986cc);
      if (!_0x80059a) {
        return null;
      }
      const _0x47172c = getMediaExt(_0x80059a, _0x3986cc);
      const _0x565887 = path.join(getMediaDir(), "" + _0x4d9120 + _0x47172c);
      if (fs.existsSync(_0x565887)) {
        return _0x565887;
      }
      const _0x2ec8b2 = await downloadMediaMessage(_0x3986cc, "buffer", {}, {
        logger: pino({
          level: "silent"
        })
      });
      if (!_0x2ec8b2 || !_0x2ec8b2.length) {
        return null;
      }
      fs.writeFileSync(_0x565887, _0x2ec8b2);
      return _0x565887;
    } catch (_0x54ead9) {
      _0x3346b3++;
      if (_0x54ead9.code === "ENOSPC" || _0x54ead9.message && _0x54ead9.message.includes("no space left")) {
        healDiskSpace();
        continue;
      }
      logger.error("Media download failed: " + _0x54ead9.message);
      return null;
    }
  }
  return null;
};
const saveMessage = async (_0x1591fd, _0x4b3eaa, _0x2d45bc, _0x162397 = false) => {
  const _0x211214 = getDb();
  const _0x1d13c8 = _0x1591fd.key.id;
  if (!_0x1d13c8) {
    return;
  }
  const _0x4d6707 = (_0x1591fd.messageTimestamp || Math.floor(Date.now() / 1000)) * 1000;
  const _0x117048 = extractBody(_0x1591fd);
  const _0x4b230c = getMediaType(_0x1591fd);
  let _0x2fb463 = null;
  if (_0x4b230c && (_0x162397 || (config.antidelete ?? defaults.antidelete))) {
    _0x2fb463 = await downloadAndSaveMedia(_0x1591fd, _0x1d13c8);
  }
  let _0x12e22c = null;
  let _0x2babec = null;
  let _0x8f2094 = 0;
  if (_0x4b230c === "document") {
    const _0x5a483d = getDocumentInfo(_0x1591fd);
    _0x12e22c = _0x5a483d.mimetype;
    _0x2babec = _0x5a483d.filename;
  }
  if (_0x4b230c === "audio") {
    const _0x7bc1b3 = getAudioInfo(_0x1591fd);
    _0x12e22c = _0x7bc1b3.mimetype;
    _0x8f2094 = _0x7bc1b3.ptt ? 1 : 0;
  }
  const _0x467586 = _0x211214.prepare("\n    INSERT OR REPLACE INTO messages\n      (id, remote_jid, sender, push_name, body, media_type, media_path, caption,\n       mimetype, file_name, ptt, from_me, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
  _0x467586.run(_0x1d13c8, _0x2d45bc, _0x4b3eaa, _0x1591fd.pushName || null, _0x117048, _0x4b230c, _0x2fb463, _0x117048 || null, _0x12e22c, _0x2babec, _0x8f2094, _0x1591fd.key.fromMe ? 1 : 0, Date.now(), _0x4d6707);
};
saveMessage.getStored = _0x5e13dc => {
  const _0x4e8746 = getDb();
  const _0x41558d = _0x4e8746.prepare("SELECT * FROM messages WHERE id = ?").get(_0x5e13dc);
  if (!_0x41558d) {
    return null;
  }
  return {
    id: _0x41558d.id,
    sender: _0x41558d.sender,
    jid: _0x41558d.remote_jid,
    pushName: _0x41558d.push_name,
    body: _0x41558d.body,
    mediaType: _0x41558d.media_type,
    mediaPath: _0x41558d.media_path,
    mimetype: _0x41558d.mimetype,
    fileName: _0x41558d.file_name,
    ptt: _0x41558d.ptt,
    caption: _0x41558d.caption,
    fromMe: !!_0x41558d.from_me,
    timestamp: _0x41558d.timestamp,
    savedAt: _0x41558d.saved_at
  };
};
const getStoredMessages = _0x2b719c => {
  const _0x3b4d20 = getDb();
  const _0x112570 = _0x3b4d20.prepare("SELECT * FROM messages WHERE remote_jid = ? ORDER BY timestamp ASC").all(_0x2b719c);
  return _0x112570.map(_0x485c01 => ({
    id: _0x485c01.id,
    sender: _0x485c01.sender,
    jid: _0x485c01.remote_jid,
    pushName: _0x485c01.push_name,
    body: _0x485c01.body,
    mediaType: _0x485c01.media_type,
    mediaPath: _0x485c01.media_path,
    mimetype: _0x485c01.mimetype,
    fileName: _0x485c01.file_name,
    ptt: _0x485c01.ptt,
    caption: _0x485c01.caption,
    fromMe: !!_0x485c01.from_me,
    timestamp: _0x485c01.timestamp,
    savedAt: _0x485c01.saved_at
  }));
};
const saveViewOnce = async (_0x170422, _0x512cb9, _0x398b9f) => {
  const _0x4805b7 = getDb();
  const _0x141325 = _0x170422.key.id;
  const _0x590574 = _0x170422.message;
  const _0x3b3806 = _0x590574?.viewOnceMessage?.message || _0x590574?.viewOnceMessageV2?.message || _0x590574?.viewOnceMessageV2Extension?.message || _0x590574;
  if (!_0x3b3806) {
    return;
  }
  let _0x402d78 = null;
  if (_0x3b3806.imageMessage) {
    _0x402d78 = "image";
  } else if (_0x3b3806.videoMessage) {
    _0x402d78 = "video";
  } else if (_0x3b3806.audioMessage) {
    _0x402d78 = "audio";
  }
  if (!_0x402d78) {
    return;
  }
  const _0x43338f = _0x3b3806[_0x402d78 + "Message"];
  let _0x5ec88b = null;
  try {
    const _0x25f62c = await downloadContentFromMessage(_0x43338f, _0x402d78);
    _0x5ec88b = Buffer.from([]);
    for await (const _0x2ac6a2 of _0x25f62c) {
      _0x5ec88b = Buffer.concat([_0x5ec88b, _0x2ac6a2]);
    }
  } catch (_0x2211ca) {
    logger.error("Download VO failed: " + _0x2211ca.message);
    return;
  }
  const _0x39a2be = _0x402d78 === "image" ? ".jpg" : _0x402d78 === "video" ? ".mp4" : _0x43338f.ptt ? ".ogg" : ".mp3";
  const _0x14ae9c = path.join(getMediaDir(), "vo_" + _0x141325 + _0x39a2be);
  fs.writeFileSync(_0x14ae9c, _0x5ec88b);
  let _0x3719a5 = _0x43338f.mimetype;
  if (!_0x3719a5) {
    _0x3719a5 = _0x402d78 === "image" ? "image/jpeg" : _0x402d78 === "video" ? "video/mp4" : _0x43338f.ptt ? "audio/ogg; codecs=opus" : "audio/mpeg";
  }
  let _0x364be2 = _0x43338f.ptt ? 1 : 0;
  let _0x334fc1 = _0x43338f.caption || "";
  try {
    const _0x494792 = _0x4805b7.prepare("\n      INSERT OR REPLACE INTO view_once\n        (id, remote_jid, sender, push_name, media_type, media_path,\n         mimetype, file_name, ptt, saved_at, timestamp, caption)\n      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n    ");
    _0x494792.run(_0x141325, _0x398b9f, _0x512cb9, _0x170422.pushName || null, _0x402d78, _0x14ae9c, _0x3719a5, null, _0x364be2, Date.now(), (_0x170422.messageTimestamp || Math.floor(Date.now() / 1000)) * 1000, _0x334fc1);
  } catch (_0x1d0226) {
    if (_0x1d0226.message.includes("no column named caption")) {
      try {
        _0x4805b7.prepare("ALTER TABLE view_once ADD COLUMN caption TEXT").run();
        const _0x3da79e = _0x4805b7.prepare("\n          INSERT OR REPLACE INTO view_once\n            (id, remote_jid, sender, push_name, media_type, media_path,\n             mimetype, file_name, ptt, saved_at, timestamp, caption)\n          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n        ");
        _0x3da79e.run(_0x141325, _0x398b9f, _0x512cb9, _0x170422.pushName || null, _0x402d78, _0x14ae9c, _0x3719a5, null, _0x364be2, Date.now(), (_0x170422.messageTimestamp || Math.floor(Date.now() / 1000)) * 1000, _0x334fc1);
      } catch (_0x40bdfd) {
        logger.error("Save VO DB Alter error: " + _0x40bdfd.message);
      }
    } else {
      logger.error("Save VO DB error: " + _0x1d0226.message);
    }
  }
};
const getViewOnce = _0x20564e => {
  const _0x2b9bf0 = getDb();
  return _0x2b9bf0.prepare("SELECT * FROM view_once WHERE id = ?").get(_0x20564e) || null;
};
const cleanupDatabase = () => {
  const _0x41b6d5 = getDb();
  const _0x48230b = Date.now();
  const _0x2155c2 = _0x41b6d5.prepare("SELECT id, media_path FROM messages WHERE saved_at < ?").all(_0x48230b - MSG_MAX_AGE_MS);
  for (const _0x556c5b of _0x2155c2) {
    if (_0x556c5b.media_path && fs.existsSync(_0x556c5b.media_path)) {
      try {
        fs.unlinkSync(_0x556c5b.media_path);
      } catch (_0x4d6151) {}
    }
  }
  _0x41b6d5.prepare("DELETE FROM messages WHERE saved_at < ?").run(_0x48230b - MSG_MAX_AGE_MS);
  const _0x4c82d5 = _0x41b6d5.prepare("SELECT id, media_path FROM view_once WHERE saved_at < ?").all(_0x48230b - VO_MAX_AGE_MS);
  for (const _0x8abcf4 of _0x4c82d5) {
    if (_0x8abcf4.media_path && fs.existsSync(_0x8abcf4.media_path)) {
      try {
        fs.unlinkSync(_0x8abcf4.media_path);
      } catch (_0x4fb61f) {}
    }
  }
  _0x41b6d5.prepare("DELETE FROM view_once WHERE saved_at < ?").run(_0x48230b - VO_MAX_AGE_MS);
  const _0x86a923 = getMediaDir();
  if (fs.existsSync(_0x86a923)) {
    const _0x57c1ff = new Set(_0x41b6d5.prepare("SELECT media_path FROM messages WHERE media_path IS NOT NULL\n                  UNION SELECT media_path FROM view_once WHERE media_path IS NOT NULL").all().map(_0x223199 => _0x223199.media_path));
    for (const _0x47313b of fs.readdirSync(_0x86a923)) {
      const _0x1b8a12 = path.join(_0x86a923, _0x47313b);
      if (!_0x57c1ff.has(_0x1b8a12)) {
        try {
          fs.unlinkSync(_0x1b8a12);
        } catch (_0x34776a) {}
      }
    }
  }
};
const startCleanupScheduler = () => {
  logger.info("⏱️ Cleanup scheduler started (every 6hrs)");
  const _0x14ddff = get();
  setInterval(() => {
    run(_0x14ddff, () => {
      cleanupDatabase();
      const _0x1a0b2f = getMediaDir();
      if (fs.existsSync(_0x1a0b2f)) {
        const _0x13a5be = Date.now() - MEDIA_MAX_AGE_MS;
        for (const _0x40e2c4 of fs.readdirSync(_0x1a0b2f)) {
          const _0x2ab39d = path.join(_0x1a0b2f, _0x40e2c4);
          try {
            if (fs.statSync(_0x2ab39d).mtimeMs < _0x13a5be) {
              fs.unlinkSync(_0x2ab39d);
            }
          } catch (_0x1c9c82) {}
        }
      }
    });
  }, MSG_MAX_AGE_MS);
};
module.exports = {
  saveMessage: saveMessage,
  saveViewOnce: saveViewOnce,
  getViewOnce: getViewOnce,
  getStoredMessages: getStoredMessages,
  startCleanupScheduler: startCleanupScheduler
};