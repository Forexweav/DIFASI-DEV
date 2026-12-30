"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

test("DIFASI session and token paths use the configured persistent data directory", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-storage-test-"));
  const previous = process.env.DIFASI_DATA_DIR;
  process.env.DIFASI_DATA_DIR = tempDir;

  try {
    const storagePath = require.resolve("../functions/storagePaths");
    delete require.cache[storagePath];
    const storage = require("../functions/storagePaths");
    assert.equal(storage.DATA_DIR, tempDir);
    assert.equal(storage.SESSION_DIR, path.join(tempDir, "session"));
    assert.equal(storage.SESSIONS_DIR, path.join(tempDir, "sessions"));
    assert.equal(storage.TOKEN_STORE_FILE, path.join(tempDir, "bots.json"));
  } finally {
    if (previous === undefined) delete process.env.DIFASI_DATA_DIR;
    else process.env.DIFASI_DATA_DIR = previous;
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("failed pairing rollback restores the token's prior status and phone mapping", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "difasi-token-test-"));
  const previousDir = process.env.DIFASI_DATA_DIR;
  process.env.DIFASI_DATA_DIR = tempDir;

  try {
    const tokenPath = require.resolve("../functions/tokenStore");
    const storagePath = require.resolve("../functions/storagePaths");
    delete require.cache[tokenPath];
    delete require.cache[storagePath];

    const tokenStore = require("../functions/tokenStore");
    const created = tokenStore.createTokenForNewBot("test-bot", "256700000001");
    assert.ok(created.token);
    tokenStore.setStatus(created.token, "LIVE");
    const prior = tokenStore.getToken(created.token);

    assert.deepEqual(tokenStore.linkPhone(created.token, "256700000002"), { ok: true });
    assert.equal(tokenStore.getToken(created.token).phone, "256700000002");
    assert.equal(tokenStore.restoreTokenState(created.token, prior), true);

    const restored = tokenStore.getToken(created.token);
    assert.equal(restored.phone, "256700000001");
    assert.equal(restored.status, "LIVE");
    assert.equal(tokenStore.getTokenForPhone("256700000001"), created.token);
    assert.equal(tokenStore.getTokenForPhone("256700000002"), null);
  } finally {
    if (previousDir === undefined) delete process.env.DIFASI_DATA_DIR;
    else process.env.DIFASI_DATA_DIR = previousDir;
    delete require.cache[require.resolve("../functions/tokenStore")];
    delete require.cache[require.resolve("../functions/storagePaths")];
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});
