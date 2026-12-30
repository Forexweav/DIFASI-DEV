"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { assertSafeDownloadUrl } = require("../lib/safeDownloadUrl");

test("accepts HTTPS URLs on public hosts", () => {
  assert.equal(
    assertSafeDownloadUrl("https://cdn.example.com/media/file.mp4"),
    "https://cdn.example.com/media/file.mp4"
  );
});

test("rejects non-HTTPS and credential-bearing URLs", () => {
  assert.throws(() => assertSafeDownloadUrl("http://cdn.example.com/file"), /HTTPS/);
  assert.throws(() => assertSafeDownloadUrl("https://user:pass@cdn.example.com/file"), /credentials/);
});

test("rejects localhost and private IPv4 destinations", () => {
  for (const host of ["localhost", "127.0.0.1", "10.0.0.8", "172.16.0.1", "192.168.1.2", "169.254.169.254"]) {
    assert.throws(() => assertSafeDownloadUrl("https://" + host + "/file"));
  }
});

test("rejects private IPv6 destinations and malformed URLs", () => {
  assert.throws(() => assertSafeDownloadUrl("https://[::1]/file"));
  assert.throws(() => assertSafeDownloadUrl("https://[fd00::1]/file"));
  assert.throws(() => assertSafeDownloadUrl("not-a-url"));
});
