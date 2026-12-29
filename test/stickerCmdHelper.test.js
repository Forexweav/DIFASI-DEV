const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const Module = require("node:module");

let context = {};
const originalLoad = Module._load;

Module._load = function(request, parent, isMain) {
  if (request === "./configContext" && parent?.filename?.endsWith(path.sep + "lib" + path.sep + "stickerCmdHelper.js")) {
    return { get: () => context };
  }
  if (request === "@whiskeysockets/baileys") {
    return { downloadMediaMessage: async () => Buffer.from("test sticker") };
  }
  return originalLoad.call(this, request, parent, isMain);
};

const helper = require("../lib/stickerCmdHelper");
Module._load = originalLoad;

test("persistent sticker directory is isolated by each bot baseDir", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-stickers-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const previous = process.env.STICKER_DATA_DIR;
  const previousVolume = process.env.RAILWAY_VOLUME_MOUNT_PATH;
  t.after(() => {
    if (previous === undefined) delete process.env.STICKER_DATA_DIR;
    else process.env.STICKER_DATA_DIR = previous;
    if (previousVolume === undefined) delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
    else process.env.RAILWAY_VOLUME_MOUNT_PATH = previousVolume;
  });

  process.env.STICKER_DATA_DIR = path.join(root, "stickers");
  delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
  context = { baseDir: path.join(root, "sessions", "bot-one") };
  const first = helper.getStickerDir();
  context = { baseDir: path.join(root, "sessions", "bot-two") };
  const second = helper.getStickerDir();

  assert.notEqual(first, second);
  assert.equal(first, path.join(root, "stickers", "bot-bot-one"));
  assert.equal(second, path.join(root, "stickers", "bot-bot-two"));
});

test("local fallback keeps stickers under the bot baseDir", t => {
  const previous = process.env.STICKER_DATA_DIR;
  const previousVolume = process.env.RAILWAY_VOLUME_MOUNT_PATH;
  t.after(() => {
    if (previous === undefined) delete process.env.STICKER_DATA_DIR;
    else process.env.STICKER_DATA_DIR = previous;
    if (previousVolume === undefined) delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
    else process.env.RAILWAY_VOLUME_MOUNT_PATH = previousVolume;
  });

  delete process.env.STICKER_DATA_DIR;
  delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
  context = { baseDir: path.join(os.tmpdir(), "difasi-local-session") };
  assert.equal(helper.getStickerDir(), path.join(os.tmpdir(), "difasi-local-session", "src", "stickers"));
});

test("registered sticker mapping and file remain available after helper reload", async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-sticker-restart-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const previous = process.env.STICKER_DATA_DIR;
  const previousVolume = process.env.RAILWAY_VOLUME_MOUNT_PATH;
  t.after(() => {
    if (previous === undefined) delete process.env.STICKER_DATA_DIR;
    else process.env.STICKER_DATA_DIR = previous;
    if (previousVolume === undefined) delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
    else process.env.RAILWAY_VOLUME_MOUNT_PATH = previousVolume;
  });

  process.env.STICKER_DATA_DIR = path.join(root, "stickers");
  delete process.env.RAILWAY_VOLUME_MOUNT_PATH;
  context = { baseDir: path.join(root, "sessions", "bot-one") };

  const message = { message: { stickerMessage: { fileSha256: Buffer.from("unique-test-sha") } } };
  const registered = await helper.registerSticker({}, message, "ping");
  assert.deepEqual(registered, { success: true, command: "ping" });

  const stickerDir = helper.getStickerDir();
  const mappingFile = path.join(stickerDir, "stickers.json");
  const mappingBeforeRestart = JSON.parse(fs.readFileSync(mappingFile, "utf8"));
  const stickerFile = path.join(stickerDir, mappingBeforeRestart.ping.file);
  assert.equal(fs.readFileSync(stickerFile, "utf8"), "test sticker");

  const helperPath = require.resolve("../lib/stickerCmdHelper");
  delete require.cache[helperPath];
  const savedLoad = Module._load;
  Module._load = function(request, parent, isMain) {
    if (request === "./configContext" && parent?.filename === helperPath) return { get: () => context };
    if (request === "@whiskeysockets/baileys") return { downloadMediaMessage: async () => Buffer.from("test sticker") };
    return savedLoad.call(this, request, parent, isMain);
  };
  let reloaded;
  try {
    reloaded = require("../lib/stickerCmdHelper");
  } finally {
    Module._load = savedLoad;
  }

  assert.equal(reloaded.findCommandBySha(Buffer.from("unique-test-sha").toString("base64")), "ping");
  assert.equal(reloaded.listMappings().length, 1);
  assert.equal(fs.readFileSync(path.join(reloaded.getStickerDir(), mappingBeforeRestart.ping.file), "utf8"), "test sticker");
  assert.equal(reloaded.removeMapping("ping"), true);
});

test("master sticker storage cannot collide with a sub-bot named master", t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-master-stickers-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const previous = process.env.STICKER_DATA_DIR;
  t.after(() => {
    if (previous === undefined) delete process.env.STICKER_DATA_DIR;
    else process.env.STICKER_DATA_DIR = previous;
  });

  process.env.STICKER_DATA_DIR = path.join(root, "stickers");
  context = { baseDir: path.join(root, "session"), botName: "master", isMaster: true };
  const masterDir = helper.getStickerDir();
  context = { baseDir: path.join(root, "sessions", "master"), botName: "master", isMaster: false };
  const subBotDir = helper.getStickerDir();

  assert.equal(masterDir, path.join(root, "stickers", "master"));
  assert.equal(subBotDir, path.join(root, "stickers", "bot-master"));
  assert.notEqual(masterDir, subBotDir);
});
