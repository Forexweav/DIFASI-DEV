'use strict';

const fs = require("fs");
const path = require("path");
const CANDIDATES = ["node_modules/@whiskeysockets/baileys/lib/Utils/messages.js", "node_modules/@whiskeysockets/baileys/lib/Utils/messages.cjs"];
function findFile() {
  for (const _0x45d8e0 of CANDIDATES) {
    const _0x460c95 = path.join(process.cwd(), _0x45d8e0);
    if (fs.existsSync(_0x460c95)) {
      return _0x460c95;
    }
  }
  return null;
}
function isPatched(_0x494993) {
  return /getFutureProofMessage\(message\)\s*\{\s*if \(message\?\.groupStatusMessageV2\)/.test(_0x494993);
}
function apply() {
  try {
    if (require.cache[require.resolve("@whiskeysockets/baileys")]) {
      throw new Error("[patch-baileys] Baileys was loaded before the patch ran.\nAdd `require('./functions/patch-baileys')()` as the FIRST Baileys-touching line in index.js.");
    }
  } catch (_0x4e61c2) {
    if (_0x4e61c2.message.startsWith("[patch-baileys]")) {
      throw _0x4e61c2;
    }
    if (_0x4e61c2.code === "MODULE_NOT_FOUND") {
      return;
    }
  }
  const _0x3d8527 = findFile();
  if (!_0x3d8527) {
    return console.warn("[patch-baileys] messages.js not found — skipping");
  }
  let _0x1db063 = fs.readFileSync(_0x3d8527, "utf8");
  if (isPatched(_0x1db063)) {
    return console.log("[patch-baileys] already patched ✅");
  }
  const _0x3561fd = /function getFutureProofMessage\(message\) \{/;
  if (!_0x3561fd.test(_0x1db063)) {
    return console.warn("[patch-baileys] pattern not found — Baileys version changed, patch skipped");
  }
  _0x1db063 = _0x1db063.replace(_0x3561fd, "function getFutureProofMessage(message) {\n    if (message?.groupStatusMessageV2) return message.groupStatusMessageV2;");
  fs.writeFileSync(_0x3d8527, _0x1db063);
  console.log("[patch-baileys] patched ✅");
}
apply();
module.exports = apply;