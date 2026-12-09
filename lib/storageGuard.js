'use strict';

const fs = require("fs");
const path = require("path");
const {
  execSync
} = require("child_process");
const {
  get
} = require("./configContext");
const THRESHOLDS = {
  WARNING: 80,
  CRITICAL: 90,
  EMERGENCY: 95
};
let monitorInterval = null;
let lastCleanup = 0;
const CLEANUP_COOLDOWN = 300000;
const getStorageUsage = () => {
  try {
    const _0x4c1325 = parseInt(execSync("du -sm ~ | cut -f1", {
      encoding: "utf8"
    }).trim());
    const _0x46afd0 = parseInt(execSync("df -k ~ | tail -1 | awk '{print $2}'", {
      encoding: "utf8"
    }).trim());
    const _0x4db29c = Math.round(_0x46afd0 / 1024);
    const _0x5d7257 = Math.max(_0x4db29c - _0x4c1325, 0);
    const _0xe5e306 = Math.round(_0x4c1325 / _0x4db29c * 100);
    return {
      usedMB: _0x4c1325,
      limitMB: _0x4db29c,
      leftMB: _0x5d7257,
      percentUsed: _0xe5e306
    };
  } catch (_0x14c9b6) {
    console.error("[STORAGE-GUARD] Failed:", _0x14c9b6.message);
    return {
      usedMB: 0,
      limitMB: 0,
      leftMB: 0,
      percentUsed: 0
    };
  }
};
const formatMB = _0x3ad6e5 => {
  if (_0x3ad6e5 >= 1024) {
    return (_0x3ad6e5 / 1024).toFixed(2) + " GB";
  }
  return _0x3ad6e5 + " MB";
};
const clearDir = (_0x322298, _0xfa2e60 = null) => {
  try {
    if (!fs.existsSync(_0x322298)) {
      return {
        count: 0,
        freedMB: 0
      };
    }
    const _0x5c6258 = fs.readdirSync(_0x322298);
    let _0x5b1b2e = 0;
    let _0x55690e = 0;
    for (const _0x8a4fff of _0x5c6258) {
      if (_0xfa2e60 && _0x8a4fff === _0xfa2e60) {
        continue;
      }
      try {
        const _0x61f010 = path.join(_0x322298, _0x8a4fff);
        const _0x4b8860 = fs.statSync(_0x61f010);
        _0x55690e += _0x4b8860.size;
        if (_0x4b8860.isDirectory()) {
          fs.rmSync(_0x61f010, {
            recursive: true,
            force: true
          });
        } else {
          fs.unlinkSync(_0x61f010);
        }
        _0x5b1b2e++;
      } catch (_0x2deabe) {
        console.error("[STORAGE-GUARD] Failed deleting:", _0x8a4fff);
      }
    }
    return {
      count: _0x5b1b2e,
      freedMB: Math.round(_0x55690e / 1024 / 1024)
    };
  } catch (_0x17e2c9) {
    console.error("[STORAGE-GUARD] clearDir error:", _0x17e2c9.message);
    return {
      count: 0,
      freedMB: 0
    };
  }
};
const performCleanup = () => {
  const _0x15d1c9 = Date.now();
  if (_0x15d1c9 - lastCleanup < CLEANUP_COOLDOWN) {
    console.log("[STORAGE-GUARD] Cleanup cooldown active");
    return null;
  }
  const _0x46200f = get().baseDir || path.join(__dirname, "..");
  console.log("[STORAGE-GUARD] Auto cleanup triggered for", _0x46200f);
  let _0x2bccc3 = 0;
  let _0x4fd900 = 0;
  const _0x1b7ec0 = [path.join(_0x46200f, "src", "session_media"), path.join(_0x46200f, "src", "session_msgs"), path.join(_0x46200f, "src", "session_statuses"), path.join(_0x46200f, "src", "session_vo"), path.join(_0x46200f, "tmp")];
  for (const _0x4c2831 of _0x1b7ec0) {
    const _0x4ad0e0 = clearDir(_0x4c2831);
    _0x2bccc3 += _0x4ad0e0.count;
    _0x4fd900 += _0x4ad0e0.freedMB;
  }
  lastCleanup = _0x15d1c9;
  console.log("[STORAGE-GUARD] Cleaned", _0x2bccc3, "files | Freed", formatMB(_0x4fd900));
  return {
    totalFiles: _0x2bccc3,
    totalFreed: _0x4fd900
  };
};
const monitorCheck = () => {
  const _0x59db14 = getStorageUsage();
  if (!_0x59db14.limitMB) {
    return;
  }
  const _0x56903d = _0x59db14.percentUsed;
  let _0x518a99 = "OK";
  if (_0x56903d >= THRESHOLDS.EMERGENCY) {
    _0x518a99 = "EMERGENCY";
  } else if (_0x56903d >= THRESHOLDS.CRITICAL) {
    _0x518a99 = "CRITICAL";
  } else if (_0x56903d >= THRESHOLDS.WARNING) {
    _0x518a99 = "WARNING";
  }
  if (_0x518a99 !== "OK") {
    console.log("[STORAGE-GUARD]", _0x518a99, "| Used:", _0x59db14.usedMB + "MB", "| Left:", _0x59db14.leftMB + "MB", "|", _0x56903d + "%");
  }
  if (_0x518a99 === "EMERGENCY") {
    performCleanup();
    const _0xde13a5 = getStorageUsage();
    console.log("[STORAGE-GUARD] After cleanup:", _0xde13a5.percentUsed + "%");
  }
};
const startMonitoring = (_0x2d6192 = 5) => {
  if (monitorInterval) {
    return;
  }
  console.log("[STORAGE-GUARD] Storage guard initialized");
  console.log("[STORAGE-GUARD] Monitoring every", _0x2d6192, "minutes");
  const _0x22ccc0 = getStorageUsage();
  console.log("[STORAGE-GUARD] Current:", _0x22ccc0.usedMB + "MB /", _0x22ccc0.limitMB + "MB", "(" + _0x22ccc0.percentUsed + "%)");
  console.log("[STORAGE-GUARD] Free:", _0x22ccc0.leftMB + "MB");
  console.log("[STORAGE-GUARD] Thresholds:", THRESHOLDS);
  if (_0x22ccc0.percentUsed >= THRESHOLDS.EMERGENCY) {
    console.log("[STORAGE-GUARD] Emergency usage detected");
    performCleanup();
  }
  const _0x4b04c1 = _0x2d6192 * 60 * 1000;
  monitorInterval = setInterval(() => {
    monitorCheck();
  }, _0x4b04c1);
  console.log("[STORAGE-GUARD] Monitoring active");
};
const stopMonitoring = () => {
  if (monitorInterval) {
    clearInterval(monitorInterval);
    monitorInterval = null;
    console.log("[STORAGE-GUARD] Monitoring stopped");
  }
};
module.exports = {
  startMonitoring: startMonitoring,
  stopMonitoring: stopMonitoring,
  getStorageUsage: getStorageUsage,
  performCleanup: performCleanup,
  clearDir: clearDir,
  formatMB: formatMB,
  THRESHOLDS: THRESHOLDS
};