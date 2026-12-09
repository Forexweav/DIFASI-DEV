const chokidar = require("chokidar");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const {
  exec
} = require("child_process");
const ROOT = path.join(__dirname, "..");
const LOCK_FILE = path.join(ROOT, ".reloading");
const PKG_FILE = path.join(ROOT, "package.json");
const CACHE_DIR = path.join(ROOT, ".npm");
const CACHE_FILE = path.join(CACHE_DIR, ".packagecache");
const IS_DEV = fs.existsSync(path.join(ROOT, "developer.js"));
let isInstalling = false;
function getHash(_0x4fb0fa) {
  try {
    const _0x23a3b6 = fs.readFileSync(_0x4fb0fa);
    return crypto.createHash("sha256").update(_0x23a3b6).digest("hex");
  } catch {
    return null;
  }
}
function runNpmInstall(_0x55bb01) {
  if (isInstalling) {
    return;
  }
  isInstalling = true;
  console.log("📦 [Watcher] package.json changed. Running npm install...");
  exec("npm install", {
    cwd: ROOT,
    timeout: 180000
  }, (_0x40b1ff, _0x440866, _0x3cd479) => {
    isInstalling = false;
    if (_0x40b1ff) {
      console.error("❌ [Watcher] npm install failed! Keeping old bot running.");
      console.error(_0x3cd479 || _0x40b1ff.message);
      return;
    }
    console.log("✅ [Watcher] npm install complete.");
    try {
      fs.mkdirSync(CACHE_DIR, {
        recursive: true
      });
      fs.writeFileSync(CACHE_FILE, getHash(PKG_FILE));
    } catch (_0x4a203b) {}
    if (_0x55bb01) {
      _0x55bb01();
    }
  });
}
function triggerReload() {
  if (!IS_DEV) {
    return;
  }
  console.log("\n🔄 Hot reload triggered. Exiting to let Guardian restart...");
  try {
    fs.writeFileSync(LOCK_FILE, "1");
  } catch (_0x4b1043) {}
  process.exit(0);
}
function setupWatcher() {
  if (!IS_DEV) {
    return;
  }
  const _0x30b106 = getHash(PKG_FILE);
  let _0x3c8dc2 = null;
  try {
    _0x3c8dc2 = fs.readFileSync(CACHE_FILE, "utf8").trim();
  } catch (_0x2461e2) {}
  if (_0x30b106 && _0x30b106 !== _0x3c8dc2) {
    runNpmInstall();
  }
  const _0x2e2f57 = chokidar.watch([PKG_FILE], {
    persistent: true,
    ignoreInitial: true,
    awaitWriteFinish: {
      stabilityThreshold: 2000,
      pollInterval: 100
    }
  });
  _0x2e2f57.on("change", () => {
    console.log("\n📝 [Watcher] package.json modified!");
    runNpmInstall(() => {
      triggerReload();
    });
  });
  console.log("🛡️ Guardian Watcher active (package.json monitor). Use .reload to restart manually.");
}
module.exports = {
  setupWatcher: setupWatcher,
  triggerReload: triggerReload
};