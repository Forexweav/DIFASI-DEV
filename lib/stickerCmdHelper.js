const fs = require("fs");
const path = require("path");
const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
const {
  get
} = require("./configContext");

const COMMANDS_DIR = path.join(__dirname, "..", "commands");

/**
 * Sticker files must live on persistent storage in Railway production.
 *
 * Set STICKER_DATA_DIR explicitly to the directory on a mounted Railway
 * volume (for example, /data/stickers). Without it, the helper uses
 * RAILWAY_VOLUME_MOUNT_PATH when provided, then the existing local directory.
 * Each bot session gets a separate subdirectory on shared persistent storage.
 */
function getBaseDir() {
  const context = get();
  return context.baseDir || path.join(__dirname, "..");
}

function getSessionStorageKey() {
  const context = get();
  // Session IDs must stay within their own directory on a shared volume.
  // Restrict the value to safe filename characters to prevent path traversal.
  // configContext currently supplies baseDir and botName, but not sessionId.
  // baseDir is unique for managed bot sessions, so use its basename as the
  // fallback instead of letting all sessions share the "default" directory.
  const baseName = path.basename(path.resolve(getBaseDir()));
  const sessionIdentity = context.sessionId || (context.isMaster ? "master" : `bot-${baseName}`);
  const sessionId = String(sessionIdentity || "default")
    .replace(/[^a-zA-Z0-9._-]/g, "_");
  return sessionId || "default";
}

function getStickerDir() {
  const configuredDir = process.env.STICKER_DATA_DIR;
  const sessionKey = getSessionStorageKey();

  if (configuredDir) {
    const resolvedDir = configuredDir.includes("{baseDir}")
      ? configuredDir.replace(/\{baseDir\}/g, getBaseDir())
      : configuredDir;
    return path.resolve(resolvedDir, sessionKey);
  }

  if (process.env.RAILWAY_VOLUME_MOUNT_PATH) {
    return path.join(process.env.RAILWAY_VOLUME_MOUNT_PATH, "stickers", sessionKey);
  }

  // Preserve the existing behavior outside Railway persistent-volume setups.
  return path.join(getBaseDir(), "src", "stickers");
}

function getDbFile() {
  return path.join(getStickerDir(), "stickers.json");
}

function ensureStickerDir() {
  const stickerDir = getStickerDir();
  fs.mkdirSync(stickerDir, { recursive: true });
  return stickerDir;
}

const loadMappings = () => {
  try {
    const dbFile = getDbFile();
    if (!fs.existsSync(dbFile)) return {};
    const parsed = JSON.parse(fs.readFileSync(dbFile, "utf8"));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (error) {
    return {};
  }
};

const saveMappings = mappings => {
  ensureStickerDir();
  const dbFile = getDbFile();
  const tempFile = dbFile + ".tmp";
  fs.writeFileSync(tempFile, JSON.stringify(mappings, null, 2));
  fs.renameSync(tempFile, dbFile);
};

const getStickerSha = message => {
  const stickerMessage = message?.message?.stickerMessage || message?.stickerMessage;
  if (!stickerMessage?.fileSha256) return null;

  const sha = stickerMessage.fileSha256;
  return Buffer.isBuffer(sha) ? sha.toString("base64") : String(sha);
};

const commandExists = command => {
  return fs.existsSync(path.join(COMMANDS_DIR, command + ".js"));
};

const registerSticker = async (sock, message, command) => {
  const mappings = loadMappings();

  if (!commandExists(command)) {
    return { error: "Command *" + command + "* does not exist." };
  }
  if (mappings[command]) {
    return { error: "Command *" + command + "* is already mapped to another sticker." };
  }

  const sha = getStickerSha(message);
  if (!sha) {
    return { error: "Could not read sticker SHA. Is it a valid sticker?" };
  }

  const existing = Object.entries(mappings).find(([, mapping]) => mapping.sha === sha);
  if (existing) {
    return { error: "This sticker is already mapped to *" + existing[0] + "*." };
  }

  let buffer;
  try {
    buffer = await downloadMediaMessage(message, "buffer", {});
  } catch (error) {
    return { error: "Failed to download sticker." };
  }

  ensureStickerDir();
  const file = sha + ".webp";
  fs.writeFileSync(path.join(getStickerDir(), file), buffer);
  mappings[command] = { sha, file };
  saveMappings(mappings);

  return { success: true, command };
};

const removeMapping = key => {
  const mappings = loadMappings();

  if (mappings[key]) {
    const mapping = mappings[key];
    delete mappings[key];
    try {
      fs.unlinkSync(path.join(getStickerDir(), mapping.file));
    } catch (error) {}
    saveMappings(mappings);
    return true;
  }

  for (const [command, mapping] of Object.entries(mappings)) {
    if (mapping.sha === key) {
      delete mappings[command];
      try {
        fs.unlinkSync(path.join(getStickerDir(), mapping.file));
      } catch (error) {}
      saveMappings(mappings);
      return true;
    }
  }

  return false;
};

const listMappings = () => {
  return Object.entries(loadMappings()).map(([command, mapping]) => ({
    command,
    ...mapping
  }));
};

const findCommandBySha = sha => {
  for (const [command, mapping] of Object.entries(loadMappings())) {
    if (mapping.sha === sha) return command;
  }
  return null;
};

module.exports = {
  getStickerSha,
  registerSticker,
  removeMapping,
  listMappings,
  findCommandBySha,
  commandExists,
  getStickerDir
};
