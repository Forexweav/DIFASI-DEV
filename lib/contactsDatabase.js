const path = require("path");
const fs = require("fs");
const {
  get
} = require("./configContext");
const dbInstances = new Map();
function getBaseDir() {
  const _0x14f8ee = get();
  return _0x14f8ee.baseDir || path.join(__dirname, "..");
}
function initContactsDb(_0x3e0c9d) {
  const _0xa0d8b3 = path.join(_0x3e0c9d, "src");
  if (!fs.existsSync(_0xa0d8b3)) {
    fs.mkdirSync(_0xa0d8b3, {
      recursive: true
    });
  }
  const _0xea4381 = path.join(_0xa0d8b3, "contacts.db");
  const _0x12c29c = path.join(_0xa0d8b3, "contacts.json");
  let _0x2232ba = null;
  let _0x59b4f9 = null;
  try {
    const _0x548884 = require("better-sqlite3");
    _0x59b4f9 = new _0x548884(_0xea4381);
    _0x59b4f9.pragma("journal_mode = WAL");
    _0x59b4f9.pragma("synchronous = NORMAL");
    _0x59b4f9.exec("\n      CREATE TABLE IF NOT EXISTS contacts (\n        jid TEXT PRIMARY KEY,\n        name TEXT,\n        notify TEXT,\n        verified_name TEXT,\n        status TEXT,\n        is_business INTEGER DEFAULT 0,\n        last_updated INTEGER NOT NULL\n      );\n      CREATE INDEX IF NOT EXISTS idx_contacts_name ON contacts(notify);\n      CREATE INDEX IF NOT EXISTS idx_contacts_verified ON contacts(verified_name);\n    ");
    _0x2232ba = "sqlite";
    console.log("[ContactsDB] 🟢 Ready: Using BetterSqlite3 ✅");
    console.log("[ContactsDB] 🍃🍃🍃🍃🍃🍃");
  } catch (_0x52f674) {
    console.log("[ContactsDB] ❌ BetterSqlite3 compile failed – falling back to disk JSON ✅");
    console.log("[ContactsDB] 📁📁📁📁📁📁");
    _0x2232ba = "json";
    _0x59b4f9 = createJsonDb(_0x12c29c);
  }
  return _0x59b4f9;
}
function getContactsDb() {
  const _0x498c2d = getBaseDir();
  if (!dbInstances.has(_0x498c2d)) {
    dbInstances.set(_0x498c2d, initContactsDb(_0x498c2d));
  }
  return dbInstances.get(_0x498c2d);
}
function createJsonDb(_0x320195) {
  let _0x8ceaec;
  try {
    if (fs.existsSync(_0x320195)) {
      _0x8ceaec = JSON.parse(fs.readFileSync(_0x320195, "utf8"));
    } else {
      _0x8ceaec = {
        contacts: []
      };
    }
  } catch (_0x1c3c65) {
    _0x8ceaec = {
      contacts: []
    };
  }
  function _0x4f1f61() {
    try {
      fs.writeFileSync(_0x320195, JSON.stringify(_0x8ceaec, null, 2));
    } catch (_0x4d2d45) {}
  }
  class _0x10dd91 {
    constructor(_0x5e7c81) {
      this.sql = _0x5e7c81.trim();
    }
    run(..._0x4d6d9a) {
      const _0x44525b = this.sql.match(/INSERT\s+INTO\s+contacts\s*\(([^)]+)\)\s*VALUES\s*\(([^)]+)\)/i);
      if (_0x44525b) {
        const _0x2b985b = _0x44525b[1].split(",").map(_0x117e62 => _0x117e62.trim());
        const _0x246321 = _0x4d6d9a.map(_0x3e3ca3 => _0x3e3ca3);
        const _0x127c2a = {};
        _0x2b985b.forEach((_0x23a9d4, _0x470059) => {
          _0x127c2a[_0x23a9d4] = _0x246321[_0x470059];
        });
        const _0x2efd33 = _0x127c2a.jid;
        const _0x4a99b3 = _0x8ceaec.contacts.findIndex(_0x505713 => _0x505713.jid === _0x2efd33);
        if (_0x4a99b3 >= 0) {
          _0x8ceaec.contacts[_0x4a99b3] = {
            ..._0x8ceaec.contacts[_0x4a99b3],
            ..._0x127c2a
          };
        } else {
          _0x8ceaec.contacts.push(_0x127c2a);
        }
        _0x4f1f61();
        return {
          changes: 1
        };
      }
      throw new Error("Unsupported run() SQL: " + this.sql);
    }
    get(..._0x26d844) {
      if (this.sql.startsWith("SELECT COUNT(*)")) {
        return {
          count: _0x8ceaec.contacts.length
        };
      }
      const _0x3c2aef = this.sql.match(/SELECT\s+\*\s+FROM\s+contacts\s+WHERE\s+(.+)/i);
      if (_0x3c2aef) {
        const _0x26cd3f = _0x3c2aef[1].trim();
        const _0x42c13a = _0x26cd3f.match(/jid\s*=\s*\?/);
        if (_0x42c13a) {
          const _0x584402 = _0x26d844[0];
          return _0x8ceaec.contacts.find(_0x55c02d => _0x55c02d.jid === _0x584402) || null;
        }
      }
      throw new Error("Unsupported get() SQL: " + this.sql);
    }
    all() {
      return [];
    }
  }
  return {
    prepare: _0x107a76 => new _0x10dd91(_0x107a76),
    exec: () => {},
    pragma: () => {},
    transaction: _0x39ab9b => {
      return (..._0x22e5bd) => {
        _0x39ab9b(..._0x22e5bd);
        _0x4f1f61();
      };
    }
  };
}
const upsertContact = _0x4c38aa => {
  const _0x30af35 = getContactsDb();
  const _0x5d1529 = _0x30af35.prepare("\n    INSERT INTO contacts (jid, name, notify, verified_name, status, is_business, last_updated)\n    VALUES (?, ?, ?, ?, ?, ?, ?)\n    ON CONFLICT(jid) DO UPDATE SET\n      name = excluded.name,\n      notify = excluded.notify,\n      verified_name = excluded.verified_name,\n      status = excluded.status,\n      is_business = excluded.is_business,\n      last_updated = excluded.last_updated\n  ");
  _0x5d1529.run(_0x4c38aa.id, _0x4c38aa.name || null, _0x4c38aa.notify || null, _0x4c38aa.verifiedName || null, _0x4c38aa.status || null, _0x4c38aa.isBusiness ? 1 : 0, Math.floor(Date.now() / 1000));
};
const bulkUpsertContacts = _0x45af6e => {
  const _0x5aecbf = getContactsDb();
  if (typeof _0x5aecbf.transaction === "function") {
    const _0x3c7009 = _0x5aecbf.prepare("\n      INSERT INTO contacts (jid, name, notify, verified_name, status, is_business, last_updated)\n      VALUES (?, ?, ?, ?, ?, ?, ?)\n      ON CONFLICT(jid) DO UPDATE SET\n        name = excluded.name,\n        notify = excluded.notify,\n        verified_name = excluded.verified_name,\n        status = excluded.status,\n        is_business = excluded.is_business,\n        last_updated = excluded.last_updated\n    ");
    const _0x55fba0 = _0x5aecbf.transaction(_0x2af2de => {
      for (const _0x3c43fd of _0x2af2de) {
        _0x3c7009.run(_0x3c43fd.id, _0x3c43fd.name || null, _0x3c43fd.notify || null, _0x3c43fd.verifiedName || null, _0x3c43fd.status || null, _0x3c43fd.isBusiness ? 1 : 0, Math.floor(Date.now() / 1000));
      }
    });
    _0x55fba0(_0x45af6e);
  } else {
    for (const _0x5709ae of _0x45af6e) {
      upsertContact(_0x5709ae);
    }
  }
  return _0x45af6e.length;
};
const countContacts = () => {
  const _0x21f71a = getContactsDb();
  const _0x1cd6aa = _0x21f71a.prepare("SELECT COUNT(*) as count FROM contacts").get();
  return _0x1cd6aa.count;
};
const getContact = _0x24dabf => {
  const _0x123cfe = getContactsDb();
  return _0x123cfe.prepare("SELECT * FROM contacts WHERE jid = ?").get(_0x24dabf) || null;
};
const getAllContacts = () => {
  const _0x45e5b8 = getContactsDb();
  try {
    const _0x5e497d = _0x45e5b8.prepare("SELECT jid FROM contacts").all();
    if (_0x5e497d && _0x5e497d.length) {
      return _0x5e497d;
    }
  } catch (_0x33eb7b) {}
  try {
    const _0x459bce = path.join(getBaseDir(), "src");
    const _0xd979c = path.join(_0x459bce, "contacts.json");
    if (fs.existsSync(_0xd979c)) {
      const _0x1f6e1b = JSON.parse(fs.readFileSync(_0xd979c, "utf8"));
      const _0x42a75e = Array.isArray(_0x1f6e1b) ? _0x1f6e1b : Array.isArray(_0x1f6e1b.contacts) ? _0x1f6e1b.contacts : [];
      return _0x42a75e.map(_0x1cc584 => ({
        jid: _0x1cc584.jid
      })).filter(_0x7f6af4 => _0x7f6af4.jid);
    }
  } catch (_0x4665af) {}
  return [];
};
module.exports = {
  getContactsDb: getContactsDb,
  upsertContact: upsertContact,
  bulkUpsertContacts: bulkUpsertContacts,
  countContacts: countContacts,
  getContact: getContact,
  getAllContacts: getAllContacts
};