"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const sessions = require("../functions/pairingSessionStore");

test("pairing sessions require the matching token", () => {
  sessions.clear();
  sessions.register("session-a", "secret-token", "master", 1000);
  assert.equal(sessions.get("session-a", "wrong-token", 1001), null);
  assert.equal(sessions.get("session-a", "secret-token", 1001).botId, "master");
});

test("pairing sessions expire after five minutes", () => {
  sessions.clear();
  sessions.register("session-b", "token", "sub-1", 1000);
  assert.equal(sessions.get("session-b", "token", 1000 + sessions.DEFAULT_TTL_MS + 1), null);
});

test("finish can be claimed once and must match bot identity", () => {
  sessions.clear();
  sessions.register("session-c", "token", "sub-2", 1000);
  assert.equal(sessions.claim("session-c", "token", "master", 1001), null);
  assert.equal(sessions.claim("session-c", "token", "sub-2", 1001).botId, "sub-2");
  assert.equal(sessions.claim("session-c", "token", "sub-2", 1002), null);
});

test("sessions can be removed after credential handoff", () => {
  sessions.clear();
  sessions.register("session-d", "token", "master", 1000);
  assert.equal(sessions.remove("session-d"), true);
  assert.equal(sessions.get("session-d", "token", 1001), null);
});
