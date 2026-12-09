const fs = require("fs");
const path = require("path");
const {
  getDb,
  getEngine
} = require("./database");
const {
  get: getCtx
} = require("./configContext");
const TTL_MS = 1200000;
const CLEANUP_INTERVAL = 300000;
const BOOT_CLEANUP = true;
const MAX_JSON_EDITS = 500;
function getBaseDir() {
  const _0x41bf6a = getCtx();
  return _0x41bf6a.baseDir || path.join(__dirname, "..");
}
function jsonCachePath() {
  return path.join(getBaseDir(), "database", "antiedit_cache.json");
}
function jsonAuditPath() {
  return path.join(getBaseDir(), "database", "message_edits.json");
}
function loadJson(_0x642906) {
  try {
    if (!fs.existsSync(_0x642906)) {
      return {};
    }
    const _0x14675a = fs.readFileSync(_0x642906, "utf8");
    const _0x45db2d = JSON.parse(_0x14675a);
    if (_0x45db2d && typeof _0x45db2d === "object") {
      return _0x45db2d;
    } else {
      return {};
    }
  } catch {
    return {};
  }
}
function saveJson(_0x5c2a4a, _0x14c1a1) {
  try {
    fs.mkdirSync(path.dirname(_0x5c2a4a), {
      recursive: true
    });
    fs.writeFileSync(_0x5c2a4a, JSON.stringify(_0x14c1a1));
  } catch (_0x428063) {
    console.error("[antieditStore] json save:", _0x428063.message);
  }
}
function ensureSqliteTables(_0x37b231) {
  _0x37b231.exec("\n    CREATE TABLE IF NOT EXISTS antiedit_cache (\n      id          TEXT PRIMARY KEY,\n      remote_jid  TEXT NOT NULL,\n      sender      TEXT,\n      push_name   TEXT,\n      body        TEXT,\n      secret      TEXT,\n      timestamp   INTEGER,\n      saved_at    INTEGER\n    );\n    CREATE INDEX IF NOT EXISTS idx_antiedit_saved_at ON antiedit_cache(saved_at);\n\n    CREATE TABLE IF NOT EXISTS message_edits (\n      id                  TEXT,\n      remote_jid          TEXT,\n      sender              TEXT,\n      original_body       TEXT,\n      new_body            TEXT,\n      original_timestamp  INTEGER,\n      edit_timestamp      INTEGER,\n      alert_sent          INTEGER DEFAULT 0\n    );\n  ");
  try {
    _0x37b231.exec("ALTER TABLE antiedit_cache ADD COLUMN secret TEXT");
  } catch (_0x282007) {}
}
let _timer = null;
let _running = false;
function _tick() {
  try {
    cleanup();
  } catch (_0x5c279e) {
    console.error("[antieditStore] cleanup tick:", _0x5c279e.message);
  }
}
function startCleanup() {
  if (_timer) {
    return;
  }
  if (BOOT_CLEANUP) {
    _tick();
  }
  _timer = setInterval(_tick, CLEANUP_INTERVAL);
  if (_timer.unref) {
    _timer.unref();
  }
  _running = true;
}
function stopCleanup() {
  if (_timer) {
    clearInterval(_timer);
    _timer = null;
  }
  _running = false;
}
function isSchedulerRunning() {
  return _running;
}
async function store(_0x22283c) {
  if (!_0x22283c || !_0x22283c.id) {
    return false;
  }
  if (!_timer) {
    startCleanup();
  }
  const _0x4215d6 = Date.now();
  const _0x41b39f = {
    id: _0x22283c.id,
    remote_jid: _0x22283c.remote_jid || "",
    sender: _0x22283c.sender || "",
    push_name: _0x22283c.push_name || "",
    body: _0x22283c.body || "",
    secret: _0x22283c.secret || null,
    timestamp: _0x22283c.timestamp || _0x4215d6,
    saved_at: _0x4215d6
  };
  try {
    if (getEngine() === "sqlite") {
      const _0x395c96 = getDb();
      ensureSqliteTables(_0x395c96);
      _0x395c96.prepare("\n        INSERT OR REPLACE INTO antiedit_cache\n        (id, remote_jid, sender, push_name, body, secret, timestamp, saved_at)\n        VALUES (?, ?, ?, ?, ?, ?, ?, ?)\n      ").run(_0x41b39f.id, _0x41b39f.remote_jid, _0x41b39f.sender, _0x41b39f.push_name, _0x41b39f.body, _0x41b39f.secret, _0x41b39f.timestamp, _0x41b39f.saved_at);
    } else {
      const _0x5deada = loadJson(jsonCachePath());
      _0x5deada[_0x41b39f.id] = _0x41b39f;
      saveJson(jsonCachePath(), _0x5deada);
    }
    return true;
  } catch (_0x270854) {
    console.error("[antieditStore] store:", _0x270854.message);
    return false;
  }
}
async function get(_0x441111) {
  if (!_0x441111) {
    return null;
  }
  const _0x5509d2 = Date.now() - TTL_MS;
  try {
    if (getEngine() === "sqlite") {
      const _0x19aea7 = getDb();
      ensureSqliteTables(_0x19aea7);
      const _0x728c37 = _0x19aea7.prepare("\n        SELECT * FROM antiedit_cache\n        WHERE id = ? AND saved_at >= ?\n      ").get(_0x441111, _0x5509d2);
      return _0x728c37 || null;
    } else {
      const _0x1d0807 = loadJson(jsonCachePath());
      const _0x56e3c2 = _0x1d0807[_0x441111];
      if (!_0x56e3c2) {
        return null;
      }
      if ((_0x56e3c2.saved_at || 0) < _0x5509d2) {
        return null;
      }
      return _0x56e3c2;
    }
  } catch (_0x50e195) {
    console.error("[antieditStore] get:", _0x50e195.message);
    return null;
  }
}
async function remove(_0x3c085c) {
  if (!_0x3c085c) {
    return false;
  }
  try {
    if (getEngine() === "sqlite") {
      const _0xd09007 = getDb();
      ensureSqliteTables(_0xd09007);
      _0xd09007.prepare("DELETE FROM antiedit_cache WHERE id = ?").run(_0x3c085c);
    } else {
      const _0x28e1ca = loadJson(jsonCachePath());
      if (_0x28e1ca[_0x3c085c]) {
        delete _0x28e1ca[_0x3c085c];
        saveJson(jsonCachePath(), _0x28e1ca);
      }
    }
    return true;
  } catch (_0x15f0f2) {
    console.error("[antieditStore] remove:", _0x15f0f2.message);
    return false;
  }
}
function cleanup() {
  const _0x164792 = Date.now() - TTL_MS;
  try {
    if (getEngine() === "sqlite") {
      const _0x8f8699 = getDb();
      ensureSqliteTables(_0x8f8699);
      _0x8f8699.prepare("DELETE FROM antiedit_cache WHERE saved_at < ?").run(_0x164792);
    } else {
      const _0x3f6f74 = jsonCachePath();
      const _0x3758a2 = loadJson(_0x3f6f74);
      let _0x15d1c4 = false;
      for (const _0xedc91e of Object.keys(_0x3758a2)) {
        if ((_0x3758a2[_0xedc91e].saved_at || 0) < _0x164792) {
          delete _0x3758a2[_0xedc91e];
          _0x15d1c4 = true;
        }
      }
      if (_0x15d1c4) {
        saveJson(_0x3f6f74, _0x3758a2);
      }
    }
  } catch (_0x3d8c81) {
    console.error("[antieditStore] cleanup:", _0x3d8c81.message);
  }
}
async function logEdit(_0x26ca7d) {
  if (!_0x26ca7d || !_0x26ca7d.id) {
    return false;
  }
  const _0x2b9da9 = Date.now();
  try {
    if (getEngine() === "sqlite") {
      const _0x22e4cd = getDb();
      ensureSqliteTables(_0x22e4cd);
      _0x22e4cd.prepare("\n        INSERT INTO message_edits\n        (id, remote_jid, sender, original_body, new_body,\n         original_timestamp, edit_timestamp, alert_sent)\n        VALUES (?, ?, ?, ?, ?, ?, ?, 0)\n      ").run(_0x26ca7d.id, _0x26ca7d.remote_jid || "", _0x26ca7d.sender || "", _0x26ca7d.original_body || "", _0x26ca7d.new_body || "", _0x26ca7d.original_timestamp || _0x2b9da9, _0x26ca7d.edit_timestamp || _0x2b9da9);
      return true;
    } else {
      const _0x427cbb = jsonAuditPath();
      fs.mkdirSync(path.dirname(_0x427cbb), {
        recursive: true
      });
      let _0x1ca461 = [];
      if (fs.existsSync(_0x427cbb)) {
        try {
          _0x1ca461 = JSON.parse(fs.readFileSync(_0x427cbb, "utf8")) || [];
        } catch {
          _0x1ca461 = [];
        }
      }
      _0x1ca461.push({
        id: _0x26ca7d.id,
        remote_jid: _0x26ca7d.remote_jid || "",
        sender: _0x26ca7d.sender || "",
        original_body: _0x26ca7d.original_body || "",
        new_body: _0x26ca7d.new_body || "",
        original_timestamp: _0x26ca7d.original_timestamp || _0x2b9da9,
        edit_timestamp: _0x26ca7d.edit_timestamp || _0x2b9da9,
        alert_sent: 0
      });
      if (_0x1ca461.length > MAX_JSON_EDITS) {
        _0x1ca461 = _0x1ca461.slice(-MAX_JSON_EDITS);
      }
      fs.writeFileSync(_0x427cbb, JSON.stringify(_0x1ca461, null, 2));
      return true;
    }
  } catch (_0x12e7cf) {
    console.error("[antieditStore] logEdit:", _0x12e7cf.message);
    return false;
  }
}
module.exports = {
  store: store,
  get: get,
  remove: remove,
  cleanup: cleanup,
  logEdit: logEdit,
  startCleanup: startCleanup,
  stopCleanup: stopCleanup,
  isSchedulerRunning: isSchedulerRunning,
  TTL_MS: TTL_MS,
  CLEANUP_INTERVAL: CLEANUP_INTERVAL
};