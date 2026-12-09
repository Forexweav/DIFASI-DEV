const path = require("path");
const fs = require("fs");
const {
  get
} = require("./configContext");
const dbInstances = new Map();
function getBaseDir() {
  const _0xae0269 = get();
  return _0xae0269.baseDir || path.join(__dirname, "..");
}
function initDbForBaseDir(_0xd8b706) {
  const _0x206d82 = path.join(_0xd8b706, "src");
  if (!fs.existsSync(_0x206d82)) {
    fs.mkdirSync(_0x206d82, {
      recursive: true
    });
  }
  const _0x42537a = path.join(_0x206d82, "vanguard.db");
  const _0x3103e0 = path.join(_0x206d82, "vanguard.json");
  let _0x5327a9 = null;
  let _0x1c77e5 = null;
  try {
    const _0x256149 = require("better-sqlite3");
    _0x1c77e5 = new _0x256149(_0x42537a);
    _0x1c77e5.pragma("journal_mode = WAL");
    _0x1c77e5.pragma("synchronous = NORMAL");
    _0x1c77e5.pragma("cache_size = -16000");
    _0x1c77e5.exec("\n      CREATE TABLE IF NOT EXISTS messages (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        push_name TEXT,\n        body TEXT,\n        media_type TEXT,\n        media_path TEXT,\n        caption TEXT,\n        mimetype TEXT,\n        file_name TEXT,\n        ptt INTEGER DEFAULT 0,\n        from_me INTEGER DEFAULT 0,\n        saved_at INTEGER NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_messages_jid ON messages(remote_jid);\n      CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender);\n      CREATE INDEX IF NOT EXISTS idx_messages_saved_at ON messages(saved_at);\n\n      CREATE TABLE IF NOT EXISTS view_once (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        push_name TEXT,\n        media_type TEXT,\n        media_path TEXT,\n        mimetype TEXT,\n        file_name TEXT,\n        ptt INTEGER DEFAULT 0,\n        saved_at INTEGER NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_view_once_jid ON view_once(remote_jid);\n\n      CREATE TABLE IF NOT EXISTS message_edits (\n        id TEXT PRIMARY KEY,\n        remote_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        original_body TEXT NOT NULL,\n        new_body TEXT NOT NULL,\n        original_timestamp INTEGER,\n        edit_timestamp INTEGER NOT NULL,\n        alert_sent INTEGER DEFAULT 0\n      );\n      CREATE INDEX IF NOT EXISTS idx_edits_jid ON message_edits(remote_jid);\n\n      CREATE TABLE IF NOT EXISTS chat_memory (\n        id TEXT PRIMARY KEY,\n        chat_jid TEXT NOT NULL,\n        user_jid TEXT NOT NULL,\n        sender TEXT NOT NULL,\n        message TEXT NOT NULL,\n        timestamp INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_chat_memory ON chat_memory(chat_jid, user_jid);\n    ");
    _0x5327a9 = "sqlite";
    console.log("[Database] 🟢 Ready: Using BetterSqlite3 ✅");
    console.log("[Database] 🍃🍃🍃🍃🍃🍃");
  } catch (_0x3e0c8f) {
    console.log("[Database] ❌ BetterSqlite3 compile failed – falling back to disk JSON ✅");
    console.log("[Database] 📁📁📁📁📁📁");
    _0x5327a9 = "json";
    _0x1c77e5 = createJsonDb(_0x3103e0);
  }
  return {
    db: _0x1c77e5,
    engine: _0x5327a9
  };
}
function getDbInstance() {
  const _0xe99678 = getBaseDir();
  if (!dbInstances.has(_0xe99678)) {
    dbInstances.set(_0xe99678, initDbForBaseDir(_0xe99678));
  }
  return dbInstances.get(_0xe99678);
}
function getDb() {
  return getDbInstance().db;
}
function getEngine() {
  return getDbInstance().engine;
}
function createJsonDb(_0x525fee) {
  const _0x1a4324 = ["messages", "view_once", "message_edits", "chat_memory"];
  let _0x311e72;
  try {
    if (fs.existsSync(_0x525fee)) {
      _0x311e72 = JSON.parse(fs.readFileSync(_0x525fee, "utf8"));
    } else {
      _0x311e72 = {};
    }
  } catch (_0xfe9527) {
    _0x311e72 = {};
  }
  for (const _0x2b3df4 of _0x1a4324) {
    if (!Array.isArray(_0x311e72[_0x2b3df4])) {
      _0x311e72[_0x2b3df4] = [];
    }
  }
  function _0xe153b5() {
    try {
      fs.writeFileSync(_0x525fee, JSON.stringify(_0x311e72, null, 2));
    } catch (_0x39ba39) {}
  }
  class _0x4b2e91 {
    constructor(_0x3b2630) {
      this.sql = _0x3b2630.trim();
    }
    run(..._0x34a67a) {
      const _0x51522f = this.sql.match(/INSERT\s+OR\s+REPLACE\s+INTO\s+(\w+)\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i);
      if (_0x51522f) {
        const _0x5512b0 = _0x51522f[1];
        const _0xc761f6 = _0x51522f[2].split(",").map(_0x1bd5e1 => _0x1bd5e1.trim());
        const _0x2150ee = _0x34a67a.map(_0x19158d => typeof _0x19158d === "string" ? _0x19158d : _0x19158d);
        const _0x417ac6 = {};
        _0xc761f6.forEach((_0x5a2036, _0x5bbc23) => {
          _0x417ac6[_0x5a2036] = _0x2150ee[_0x5bbc23];
        });
        if (!_0x311e72[_0x5512b0]) {
          _0x311e72[_0x5512b0] = [];
        }
        const _0x517104 = _0x311e72[_0x5512b0].findIndex(_0x1e2043 => _0x1e2043.id === _0x417ac6.id);
        if (_0x517104 >= 0) {
          _0x311e72[_0x5512b0][_0x517104] = _0x417ac6;
        } else {
          _0x311e72[_0x5512b0].push(_0x417ac6);
        }
        _0xe153b5();
        return {
          changes: 1
        };
      }
      const _0x4950b9 = this.sql.match(/DELETE\s+FROM\s+(\w+)\s+WHERE\s+id\s*=\s*\?/i);
      if (_0x4950b9) {
        const _0x4bd9e0 = _0x4950b9[1];
        const _0x41b8b7 = _0x34a67a[0];
        if (!_0x311e72[_0x4bd9e0]) {
          return {
            changes: 0
          };
        }
        const _0x1a8151 = _0x311e72[_0x4bd9e0].length;
        _0x311e72[_0x4bd9e0] = _0x311e72[_0x4bd9e0].filter(_0x394928 => _0x394928.id != _0x41b8b7);
        _0xe153b5();
        return {
          changes: _0x1a8151 - _0x311e72[_0x4bd9e0].length
        };
      }
      const _0x30730c = this.sql.match(/DELETE\s+FROM\s+(\w+)\s+WHERE\s+(.+)/i);
      if (_0x30730c) {
        const _0x446663 = _0x30730c[1];
        const _0x364a19 = _0x30730c[2].replace(/\s+/g, " ").trim();
        const _0x4e2528 = _0x364a19.match(/^(\w+)\s*<\s*\?$/);
        if (_0x4e2528) {
          const _0x132ccf = _0x4e2528[1];
          const _0x25f5a8 = _0x34a67a[0];
          if (!_0x311e72[_0x446663]) {
            _0x311e72[_0x446663] = [];
          }
          const _0xf3c877 = _0x311e72[_0x446663].length;
          _0x311e72[_0x446663] = _0x311e72[_0x446663].filter(_0x16afbb => _0x16afbb[_0x132ccf] >= _0x25f5a8);
          _0xe153b5();
          return {
            changes: _0xf3c877 - _0x311e72[_0x446663].length
          };
        }
      }
      throw new Error("Unsupported run() SQL: " + this.sql);
    }
    get(..._0x17c864) {
      const _0x1a3f9d = this.sql.match(/SELECT\s+\*\s+FROM\s+(\w+)\s+WHERE\s+(.+)/i);
      if (_0x1a3f9d) {
        const _0x3dd6f9 = _0x1a3f9d[1];
        const _0x4553a2 = _0x1a3f9d[2].replace(/\s+/g, " ").trim();
        if (!_0x311e72[_0x3dd6f9]) {
          return null;
        }
        const _0x58a6b3 = _0x4553a2.match(/^id\s*=\s*\?$/);
        if (_0x58a6b3) {
          const _0x275e26 = _0x17c864[0];
          return _0x311e72[_0x3dd6f9].find(_0x353757 => _0x353757.id === _0x275e26) || null;
        }
      }
      if (this.sql.startsWith("SELECT COUNT(*)")) {
        const _0x441206 = this.sql.match(/FROM\s+(\w+)/i);
        if (_0x441206) {
          const _0x5a7fae = _0x441206[1];
          return {
            count: (_0x311e72[_0x5a7fae] || []).length
          };
        }
      }
      throw new Error("Unsupported get() SQL: " + this.sql);
    }
    all(..._0x31dd94) {
      const _0x27118f = this.sql.match(/SELECT\s+(.+)\s+FROM\s+(\w+)\s*(WHERE\s+(.+?)\s*)?(ORDER\s+BY\s+(.+))?\s*(LIMIT\s+(\d+))?\s*$/i);
      if (!_0x27118f) {
        throw new Error("Unsupported all() SQL: " + this.sql);
      }
      const _0x4aea65 = _0x27118f[1] === "*" ? null : _0x27118f[1].split(",").map(_0x345d0c => _0x345d0c.trim());
      const _0x4ad3fb = _0x27118f[2];
      if (!_0x311e72[_0x4ad3fb]) {
        _0x311e72[_0x4ad3fb] = [];
      }
      let _0x1f7b23 = _0x311e72[_0x4ad3fb].slice();
      const _0x515731 = _0x27118f[4] ? _0x27118f[4].trim() : null;
      if (_0x515731) {
        const _0x31ed9e = _0x515731.split(/\s+AND\s+/i).map(_0x4b101a => _0x4b101a.trim());
        _0x1f7b23 = _0x1f7b23.filter(_0x1fe682 => {
          return _0x31ed9e.every(_0x42d335 => {
            const _0x1323c4 = _0x42d335.split(/\s+/);
            if (_0x1323c4.length === 3 && _0x1323c4[1] === "=") {
              const _0x1a9aaf = _0x1323c4[0];
              const _0x217cb7 = _0x1323c4[2].startsWith("?") ? _0x31dd94.shift() : _0x1323c4[2].replace(/'/g, "");
              return _0x1fe682[_0x1a9aaf] == _0x217cb7;
            }
            if (_0x1323c4.length === 3 && _0x1323c4[1] === "<") {
              const _0x3e307f = _0x1323c4[0];
              const _0x524a3f = _0x1323c4[2].startsWith("?") ? _0x31dd94.shift() : _0x1323c4[2];
              return _0x1fe682[_0x3e307f] < _0x524a3f;
            }
            return true;
          });
        });
      }
      const _0x33899c = _0x27118f[6] ? _0x27118f[6].trim() : null;
      if (_0x33899c) {
        const [_0xf02c80, _0x3d9d0b] = _0x33899c.split(/\s+/);
        const _0x7fede9 = _0x3d9d0b?.toUpperCase() === "DESC" ? -1 : 1;
        _0x1f7b23.sort((_0x46ada4, _0x3b5d27) => _0x46ada4[_0xf02c80] < _0x3b5d27[_0xf02c80] ? -_0x7fede9 : _0x46ada4[_0xf02c80] > _0x3b5d27[_0xf02c80] ? _0x7fede9 : 0);
      }
      const _0x3f3636 = _0x27118f[8] ? parseInt(_0x27118f[8]) : null;
      if (_0x3f3636) {
        _0x1f7b23 = _0x1f7b23.slice(0, _0x3f3636);
      }
      if (_0x4aea65) {
        return _0x1f7b23.map(_0x4f9074 => {
          const _0x3c3121 = {};
          _0x4aea65.forEach(_0x1d560f => _0x3c3121[_0x1d560f] = _0x4f9074[_0x1d560f]);
          return _0x3c3121;
        });
      }
      return _0x1f7b23;
    }
  }
  return {
    prepare: _0x48e7d1 => new _0x4b2e91(_0x48e7d1),
    exec: () => {},
    pragma: () => {}
  };
}
module.exports = {
  getDb: getDb,
  getEngine: getEngine,
  get engine() {
    return getEngine();
  }
};