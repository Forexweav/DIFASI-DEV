const fs = require("fs");
const path = require("path");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const pino = require("pino");
const logger = require("./logger");
const config = require("../config");
const defaults = require("../defaults");
const {
  getDb
} = require("./database");
const MEDIA_DIR = path.join(__dirname, "..", "src", "session_media");
const MEDIA_MAX_AGE_MS = 21600000;
const MSG_MAX_AGE_MS = 21600000;
const VO_MAX_AGE_MS = 86400000;
if (!fs.existsSync(MEDIA_DIR)) {
  fs.mkdirSync(MEDIA_DIR, {
    recursive: true
  });
}
const extractBody = _0x1eda2d => {
  const _0x59a2af = _0x1eda2d.message;
  if (!_0x59a2af) {
    return "";
  }
  return _0x59a2af.conversation || _0x59a2af.extendedTextMessage?.text || _0x59a2af.imageMessage?.caption || _0x59a2af.videoMessage?.caption || _0x59a2af.documentMessage?.caption || "";
};
const getMediaType = _0x412ea1 => {
  const _0x159269 = _0x412ea1.message;
  if (!_0x159269) {
    return null;
  }
  if (_0x159269.imageMessage) {
    return "image";
  }
  if (_0x159269.videoMessage) {
    return "video";
  }
  if (_0x159269.audioMessage) {
    return "audio";
  }
  if (_0x159269.documentMessage) {
    return "document";
  }
  if (_0x159269.stickerMessage) {
    return "sticker";
  }
  return null;
};
const getDocumentInfo = _0x57ec8c => {
  const _0x1a8d66 = _0x57ec8c.message?.documentMessage;
  if (!_0x1a8d66) {
    return {
      ext: ".bin",
      mimetype: "application/octet-stream",
      filename: null
    };
  }
  const _0x266280 = {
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
  const _0x4c0b90 = _0x266280[_0x1a8d66.mimetype] || _0x1a8d66.fileName?.match(/\.[^.]+$/)?.[0] || ".bin";
  return {
    ext: _0x4c0b90,
    mimetype: _0x1a8d66.mimetype || "application/octet-stream",
    filename: _0x1a8d66.fileName || null
  };
};
const getAudioInfo = _0x7f43c1 => {
  const _0x4dd6c9 = _0x7f43c1.message?.audioMessage;
  if (!_0x4dd6c9) {
    return {
      ext: ".ogg",
      mimetype: "audio/ogg; codecs=opus",
      ptt: false
    };
  }
  return {
    ext: _0x4dd6c9.ptt ? ".ogg" : ".mp3",
    mimetype: _0x4dd6c9.mimetype || (_0x4dd6c9.ptt ? "audio/ogg; codecs=opus" : "audio/mpeg"),
    ptt: _0x4dd6c9.ptt ?? false
  };
};
const getMediaExt = (_0x2fd677, _0x4a04e7) => {
  switch (_0x2fd677) {
    case "image":
      return ".jpg";
    case "video":
      return ".mp4";
    case "sticker":
      return ".webp";
    case "audio":
      return getAudioInfo(_0x4a04e7).ext;
    case "document":
      return getDocumentInfo(_0x4a04e7).ext;
    default:
      return ".bin";
  }
};
const healDiskSpace = () => {
  const _0x4ea513 = (100 + Math.random() * 100) * 1024 * 1024;
  let _0x5d4f73 = 0;
  try {
    const _0x260ac1 = [];
    if (fs.existsSync(MEDIA_DIR)) {
      for (const _0x3bb637 of fs.readdirSync(MEDIA_DIR)) {
        const _0x4dc380 = path.join(MEDIA_DIR, _0x3bb637);
        try {
          const _0x1bfd20 = fs.statSync(_0x4dc380);
          if (_0x1bfd20.isFile()) {
            _0x260ac1.push({
              path: _0x4dc380,
              size: _0x1bfd20.size,
              mtime: _0x1bfd20.mtimeMs
            });
          }
        } catch (_0x157fde) {}
      }
    }
    _0x260ac1.sort((_0x49221c, _0x214337) => _0x49221c.mtime - _0x214337.mtime);
    for (const _0x5e5d94 of _0x260ac1) {
      if (_0x5d4f73 >= _0x4ea513) {
        break;
      }
      try {
        fs.unlinkSync(_0x5e5d94.path);
        _0x5d4f73 += _0x5e5d94.size;
      } catch (_0x5e4ea6) {}
    }
    if (_0x5d4f73 > 0) {
      logger.warn("🩹 Freed " + (_0x5d4f73 / 1024 / 1024).toFixed(1) + "MB");
    }
  } catch (_0x25bfdf) {
    logger.error("Heal error: " + _0x25bfdf.message);
  }
  return _0x5d4f73;
};
const downloadAndSaveMedia = async (_0x48e06d, _0x438242) => {
  let _0x235fb2 = 0;
  while (_0x235fb2 < 2) {
    try {
      const _0x13975c = getMediaType(_0x48e06d);
      if (!_0x13975c) {
        return null;
      }
      const _0x2c1a79 = getMediaExt(_0x13975c, _0x48e06d);
      const _0x410135 = path.join(MEDIA_DIR, "" + _0x438242 + _0x2c1a79);
      if (fs.existsSync(_0x410135)) {
        return _0x410135;
      }
      const _0x5a2227 = await downloadMediaMessage(_0x48e06d, "buffer", {}, {
        logger: pino({
          level: "silent"
        })
      });
      if (!_0x5a2227 || !_0x5a2227.length) {
        return null;
      }
      fs.writeFileSync(_0x410135, _0x5a2227);
      return _0x410135;
    } catch (_0x36854e) {
      _0x235fb2++;
      if (_0x36854e.code === "ENOSPC" || _0x36854e.message && _0x36854e.message.includes("no space left")) {
        healDiskSpace();
        continue;
      }
      logger.error("Media download failed: " + _0x36854e.message);
      return null;
    }
  }
  return null;
};
const saveMessage = async (_0xd22e2f, _0x2a99f3, _0x5873c9) => {
  const _0x1b5f96 = getDb();
  const _0x33e5af = _0xd22e2f.key.id;
  if (!_0x33e5af) {
    return;
  }
  const _0x124454 = (_0xd22e2f.messageTimestamp || Math.floor(Date.now() / 1000)) * 1000;
  const _0x53ae0b = extractBody(_0xd22e2f);
  const _0x142568 = getMediaType(_0xd22e2f);
  let _0x38f3f9 = null;
  if (_0x142568 && (config.antidelete ?? defaults.antidelete)) {
    _0x38f3f9 = await downloadAndSaveMedia(_0xd22e2f, _0x33e5af);
  }
  let _0x553c3c = null;
  let _0x243262 = null;
  let _0x12d6a6 = 0;
  if (_0x142568 === "document") {
    const _0x56cbea = getDocumentInfo(_0xd22e2f);
    _0x553c3c = _0x56cbea.mimetype;
    _0x243262 = _0x56cbea.filename;
  }
  if (_0x142568 === "audio") {
    const _0x3465cb = getAudioInfo(_0xd22e2f);
    _0x553c3c = _0x3465cb.mimetype;
    _0x12d6a6 = _0x3465cb.ptt ? 1 : 0;
  }
  const _0x5278ca = _0x1b5f96.prepare("\n    INSERT OR REPLACE INTO messages\n      (id, remote_jid, sender, push_name, body, media_type, media_path, caption,\n       mimetype, file_name, ptt, from_me, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
  _0x5278ca.run(_0x33e5af, _0x5873c9, _0x2a99f3, _0xd22e2f.pushName || null, _0x53ae0b, _0x142568, _0x38f3f9, _0x53ae0b || null, _0x553c3c, _0x243262, _0x12d6a6, _0xd22e2f.key.fromMe ? 1 : 0, Date.now(), _0x124454);
};
saveMessage.getStored = _0xdf56a9 => {
  const _0x5cc224 = getDb();
  const _0x151002 = _0x5cc224.prepare("SELECT * FROM messages WHERE id = ?").get(_0xdf56a9);
  if (!_0x151002) {
    return null;
  }
  return {
    id: _0x151002.id,
    sender: _0x151002.sender,
    jid: _0x151002.remote_jid,
    pushName: _0x151002.push_name,
    body: _0x151002.body,
    mediaType: _0x151002.media_type,
    mediaPath: _0x151002.media_path,
    mimetype: _0x151002.mimetype,
    fileName: _0x151002.file_name,
    ptt: _0x151002.ptt,
    caption: _0x151002.caption,
    fromMe: !!_0x151002.from_me,
    timestamp: _0x151002.timestamp,
    savedAt: _0x151002.saved_at
  };
};
const getStoredMessages = _0x5cba01 => {
  const _0x20c45e = getDb();
  const _0x17ec73 = _0x20c45e.prepare("SELECT * FROM messages WHERE remote_jid = ? ORDER BY timestamp ASC").all(_0x5cba01);
  return _0x17ec73.map(_0x40e1b0 => ({
    id: _0x40e1b0.id,
    sender: _0x40e1b0.sender,
    jid: _0x40e1b0.remote_jid,
    pushName: _0x40e1b0.push_name,
    body: _0x40e1b0.body,
    mediaType: _0x40e1b0.media_type,
    mediaPath: _0x40e1b0.media_path,
    mimetype: _0x40e1b0.mimetype,
    fileName: _0x40e1b0.file_name,
    ptt: _0x40e1b0.ptt,
    caption: _0x40e1b0.caption,
    fromMe: !!_0x40e1b0.from_me,
    timestamp: _0x40e1b0.timestamp,
    savedAt: _0x40e1b0.saved_at
  }));
};
const saveViewOnce = async (_0x3c3312, _0x4e2faf, _0x411c35) => {
  const _0x18606b = getDb();
  const _0xb07888 = _0x3c3312.key.id;
  const _0x16c332 = _0x3c3312.message;
  const _0x4e2ad3 = _0x16c332?.viewOnceMessage?.message || _0x16c332?.viewOnceMessageV2?.message || _0x16c332?.viewOnceMessageV2Extension?.message || null;
  if (!_0x4e2ad3) {
    return;
  }
  const _0x12c8d9 = {
    message: _0x4e2ad3,
    key: _0x3c3312.key
  };
  const _0x4b4251 = getMediaType(_0x12c8d9);
  let _0x3f508b = null;
  let _0x4ea014 = null;
  let _0x409142 = null;
  let _0xb79d2b = 0;
  if (_0x4b4251) {
    _0x3f508b = await downloadAndSaveMedia(_0x12c8d9, "vo_" + _0xb07888);
    if (_0x4b4251 === "document") {
      const _0x49e9d0 = getDocumentInfo(_0x12c8d9);
      _0x4ea014 = _0x49e9d0.mimetype;
      _0x409142 = _0x49e9d0.filename;
    }
    if (_0x4b4251 === "audio") {
      const _0x3de2da = getAudioInfo(_0x12c8d9);
      _0x4ea014 = _0x3de2da.mimetype;
      _0xb79d2b = _0x3de2da.ptt ? 1 : 0;
    }
  }
  const _0x4d445c = _0x18606b.prepare("\n    INSERT OR REPLACE INTO view_once\n      (id, remote_jid, sender, push_name, media_type, media_path,\n       mimetype, file_name, ptt, saved_at, timestamp)\n    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)\n  ");
  _0x4d445c.run(_0xb07888, _0x411c35, _0x4e2faf, _0x3c3312.pushName || null, _0x4b4251, _0x3f508b, _0x4ea014, _0x409142, _0xb79d2b, Date.now(), (_0x3c3312.messageTimestamp || Math.floor(Date.now() / 1000)) * 1000);
};
const getViewOnce = _0x57d536 => {
  const _0x5a2f0e = getDb();
  return _0x5a2f0e.prepare("SELECT * FROM view_once WHERE id = ?").get(_0x57d536) || null;
};
const cleanupDatabase = () => {
  const _0x3cfb9f = getDb();
  const _0xbc3bd1 = Date.now();
  const _0x1f6de4 = _0x3cfb9f.prepare("\n    SELECT id, media_path FROM messages WHERE saved_at < ?\n  ").all(_0xbc3bd1 - MSG_MAX_AGE_MS);
  for (const _0x25242e of _0x1f6de4) {
    if (_0x25242e.media_path && fs.existsSync(_0x25242e.media_path)) {
      try {
        fs.unlinkSync(_0x25242e.media_path);
      } catch (_0x109f81) {}
    }
  }
  _0x3cfb9f.prepare("DELETE FROM messages WHERE saved_at < ?").run(_0xbc3bd1 - MSG_MAX_AGE_MS);
  const _0x4184ea = _0x3cfb9f.prepare("\n    SELECT id, media_path FROM view_once WHERE saved_at < ?\n  ").all(_0xbc3bd1 - VO_MAX_AGE_MS);
  for (const _0x4339fc of _0x4184ea) {
    if (_0x4339fc.media_path && fs.existsSync(_0x4339fc.media_path)) {
      try {
        fs.unlinkSync(_0x4339fc.media_path);
      } catch (_0x2f4907) {}
    }
  }
  _0x3cfb9f.prepare("DELETE FROM view_once WHERE saved_at < ?").run(_0xbc3bd1 - VO_MAX_AGE_MS);
  if (fs.existsSync(MEDIA_DIR)) {
    const _0x40eb57 = new Set(_0x3cfb9f.prepare("SELECT media_path FROM messages WHERE media_path IS NOT NULL\n                  UNION SELECT media_path FROM view_once WHERE media_path IS NOT NULL").all().map(_0x173ac8 => _0x173ac8.media_path));
    for (const _0xee1b63 of fs.readdirSync(MEDIA_DIR)) {
      const _0x2c772 = path.join(MEDIA_DIR, _0xee1b63);
      if (!_0x40eb57.has(_0x2c772)) {
        try {
          fs.unlinkSync(_0x2c772);
        } catch (_0x8248a3) {}
      }
    }
  }
};
const startCleanupScheduler = () => {
  logger.info("⏱️ Cleanup scheduler started (every 6hrs)");
  setInterval(() => {
    cleanupDatabase();
    if (fs.existsSync(MEDIA_DIR)) {
      const _0x21afc2 = Date.now() - MEDIA_MAX_AGE_MS;
      for (const _0x106a2b of fs.readdirSync(MEDIA_DIR)) {
        const _0x58cd6b = path.join(MEDIA_DIR, _0x106a2b);
        try {
          if (fs.statSync(_0x58cd6b).mtimeMs < _0x21afc2) {
            fs.unlinkSync(_0x58cd6b);
          }
        } catch (_0x4f64d6) {}
      }
    }
  }, MSG_MAX_AGE_MS);
};
module.exports = {
  saveMessage: saveMessage,
  saveViewOnce: saveViewOnce,
  getViewOnce: getViewOnce,
  getStoredMessages: getStoredMessages,
  startCleanupScheduler: startCleanupScheduler
};