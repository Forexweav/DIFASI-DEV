'use strict';

const fs = require("fs");
const path = require("path");
const {
  get: getCtx
} = require("./configContext");
const levenshteinDistance = require("../functions/leven");
const TURSO_URL = process.env.TURSO_URL || "";
const TURSO_TOKEN = process.env.TURSO_TOKEN || "";
const TURSO_TABLE = "timezones";
let MASTER = [];
try {
  MASTER = require("./localTimeZones.json");
  if (!Array.isArray(MASTER)) {
    MASTER = [];
  }
} catch (_0x2437da) {
  MASTER = [];
}
const VALID = MASTER.filter(_0x14cc18 => {
  if (!_0x14cc18 || typeof _0x14cc18.value !== "string") {
    return false;
  }
  try {
    new Intl.DateTimeFormat("en-US", {
      timeZone: _0x14cc18.value
    }).format();
    return true;
  } catch (_0x42114b) {
    return false;
  }
});
const VALID_SET = new Set(VALID.map(_0x411ef3 => _0x411ef3.value));
const VALID_LOWER = new Map(VALID.map(_0x1f831d => [_0x1f831d.value.toLowerCase(), _0x1f831d.value]));
const BY_CITY = new Map();
for (const e of VALID) {
  const k = String(e.city || "").toLowerCase();
  if (!k) {
    continue;
  }
  if (!BY_CITY.has(k)) {
    BY_CITY.set(k, []);
  }
  BY_CITY.get(k).push(e.value);
}
const _caches = new Map();
function dataPath() {
  const _0x177b45 = getCtx() || {};
  const _0x5c37ea = _0x177b45.baseDir || path.join(__dirname, "..");
  const _0x3ad7d4 = path.join(_0x5c37ea, "data");
  try {
    fs.mkdirSync(_0x3ad7d4, {
      recursive: true
    });
  } catch (_0x322fdf) {}
  return path.join(_0x3ad7d4, "timezones.json");
}
function normalizePhone(_0x694fba) {
  return String(_0x694fba || "").replace(/[^0-9]/g, "");
}
function loadLocal() {
  const _0x54a34b = dataPath();
  if (_caches.has(_0x54a34b)) {
    return _caches.get(_0x54a34b);
  }
  let _0x1b1c95 = {};
  try {
    if (fs.existsSync(_0x54a34b)) {
      _0x1b1c95 = JSON.parse(fs.readFileSync(_0x54a34b, "utf8")) || {};
      if (typeof _0x1b1c95 !== "object" || Array.isArray(_0x1b1c95)) {
        _0x1b1c95 = {};
      }
    }
  } catch (_0x21affd) {
    _0x1b1c95 = {};
  }
  _caches.set(_0x54a34b, _0x1b1c95);
  return _0x1b1c95;
}
function saveLocal() {
  const _0x40079e = dataPath();
  const _0x28391d = _caches.get(_0x40079e) || {};
  try {
    fs.writeFileSync(_0x40079e, JSON.stringify(_0x28391d, null, 2));
  } catch (_0x203889) {}
}
let _turso = null;
let _tursoReady = false;
let _tursoDead = false;
function turso() {
  if (_tursoDead) {
    return null;
  }
  if (_turso) {
    return _turso;
  }
  if (!TURSO_TOKEN || TURSO_TOKEN === "PASTE_YOUR_TURSO_TOKEN_HERE") {
    _tursoDead = true;
    return null;
  }
  let _0x421079 = null;
  try {
    _0x421079 = require("@libsql/client").createClient;
  } catch (_0x1fd007) {
    _tursoDead = true;
    return null;
  }
  try {
    _turso = _0x421079({
      url: TURSO_URL,
      authToken: TURSO_TOKEN
    });
    return _turso;
  } catch (_0x37c2df) {
    _tursoDead = true;
    return null;
  }
}
async function ensureTable() {
  if (_tursoReady) {
    return true;
  }
  const _0x1f3f8b = turso();
  if (!_0x1f3f8b) {
    return false;
  }
  try {
    await _0x1f3f8b.execute("CREATE TABLE IF NOT EXISTS " + TURSO_TABLE + " (phone TEXT PRIMARY KEY, tz TEXT NOT NULL, updated_at INTEGER NOT NULL)");
    _tursoReady = true;
    return true;
  } catch (_0x2e945c) {
    return false;
  }
}
let _queue = Promise.resolve();
function enqueue(_0x5bc0a5) {
  _queue = _queue.then(_0x5bc0a5).catch(() => {});
  return _queue;
}
async function cloudUpsert(_0x309e92, _0x30ccda) {
  const _0xfc7829 = turso();
  if (!_0xfc7829) {
    return;
  }
  if (!(await ensureTable())) {
    return;
  }
  try {
    await _0xfc7829.execute({
      sql: "INSERT INTO " + TURSO_TABLE + " (phone, tz, updated_at) VALUES (?, ?, ?) ON CONFLICT(phone) DO UPDATE SET tz = excluded.tz, updated_at = excluded.updated_at",
      args: [_0x309e92, _0x30ccda, Date.now()]
    });
  } catch (_0x3f7fe5) {}
}
async function cloudDelete(_0x5a277f) {
  const _0x29fc7b = turso();
  if (!_0x29fc7b) {
    return;
  }
  if (!(await ensureTable())) {
    return;
  }
  try {
    await _0x29fc7b.execute({
      sql: "DELETE FROM " + TURSO_TABLE + " WHERE phone = ?",
      args: [_0x5a277f]
    });
  } catch (_0x57af4e) {}
}
function flush() {
  return _queue;
}
async function hydrate() {
  const _0x533a01 = turso();
  if (!_0x533a01) {
    return {
      ok: false,
      reason: "cloud-disabled",
      loaded: 0
    };
  }
  if (!(await ensureTable())) {
    return {
      ok: false,
      reason: "table-init-failed",
      loaded: 0
    };
  }
  try {
    const _0x1cf113 = await _0x533a01.execute("SELECT phone, tz FROM " + TURSO_TABLE);
    const _0x243b19 = loadLocal();
    let _0x5a84a1 = 0;
    for (const _0x10c44b of _0x1cf113.rows) {
      const _0x4c9bfe = normalizePhone(_0x10c44b.phone);
      const _0x518178 = String(_0x10c44b.tz || "");
      if (!_0x4c9bfe) {
        continue;
      }
      if (!VALID_SET.has(_0x518178)) {
        continue;
      }
      _0x243b19[_0x4c9bfe] = _0x518178;
      _0x5a84a1++;
    }
    saveLocal();
    return {
      ok: true,
      loaded: _0x5a84a1,
      total: _0x1cf113.rows.length
    };
  } catch (_0x5c7653) {
    return {
      ok: false,
      reason: _0x5c7653.message || "hydrate-failed",
      loaded: 0
    };
  }
}
function defaultTz() {
  const _0x516a48 = getCtx() || {};
  const _0x3fab45 = _0x516a48.config || {};
  const _0x599d82 = _0x516a48.defaults || {};
  return _0x3fab45.defaultTimezone || _0x599d82.defaultTimezone || "Africa/Nairobi";
}
function getTz(_0x2e0877) {
  const _0x47edb1 = normalizePhone(_0x2e0877);
  if (!_0x47edb1) {
    return null;
  }
  const _0x4377b9 = loadLocal();
  return _0x4377b9[_0x47edb1] || null;
}
function getTzOrDefault(_0xea6401) {
  return getTz(_0xea6401) || defaultTz();
}
function setTz(_0x4828d5, _0x162f05) {
  const _0x40917f = normalizePhone(_0x4828d5);
  if (!_0x40917f) {
    return {
      ok: false,
      reason: "bad-phone"
    };
  }
  if (!VALID_SET.has(_0x162f05)) {
    return {
      ok: false,
      reason: "bad-zone"
    };
  }
  const _0x3f2b36 = loadLocal();
  _0x3f2b36[_0x40917f] = _0x162f05;
  saveLocal();
  if (_0x162f05 === defaultTz()) {
    enqueue(() => cloudDelete(_0x40917f));
  } else {
    enqueue(() => cloudUpsert(_0x40917f, _0x162f05));
  }
  return {
    ok: true,
    tz: _0x162f05
  };
}
function clearTz(_0x4b2277) {
  const _0x102d9a = normalizePhone(_0x4b2277);
  if (!_0x102d9a) {
    return {
      ok: false,
      reason: "bad-phone"
    };
  }
  const _0x445abb = loadLocal();
  if (!(_0x102d9a in _0x445abb)) {
    return {
      ok: false,
      reason: "not-set"
    };
  }
  delete _0x445abb[_0x102d9a];
  saveLocal();
  enqueue(() => cloudDelete(_0x102d9a));
  return {
    ok: true
  };
}
function isValidTz(_0x37434a) {
  return VALID_SET.has(_0x37434a);
}
function getEntry(_0x146a76) {
  if (!isValidTz(_0x146a76)) {
    return null;
  }
  for (const _0x339435 of VALID) {
    if (_0x339435.value === _0x146a76) {
      return _0x339435;
    }
  }
  return null;
}
function suggest(_0x193337, _0x5d4e63 = 6) {
  const _0x14f91d = String(_0x193337 || "").trim();
  if (!_0x14f91d) {
    return [];
  }
  const _0x258900 = _0x14f91d.toLowerCase();
  if (VALID_LOWER.has(_0x258900)) {
    return [VALID_LOWER.get(_0x258900)];
  }
  if (BY_CITY.has(_0x258900)) {
    return BY_CITY.get(_0x258900).slice(0, _0x5d4e63);
  }
  const _0xbd1725 = _0x258900.replace(/\s+/g, "_");
  const _0x1c348e = VALID.map(_0x1305a6 => ({
    v: _0x1305a6.value,
    d: levenshteinDistance(_0xbd1725, _0x1305a6.value.toLowerCase())
  }));
  _0x1c348e.sort((_0x4721c2, _0x5da44b) => _0x4721c2.d - _0x5da44b.d);
  return _0x1c348e.filter(_0x2f00bc => _0x2f00bc.d <= Math.max(3, Math.floor(_0xbd1725.length / 2))).slice(0, _0x5d4e63).map(_0x169a79 => _0x169a79.v);
}
function search(_0x20c7ef, _0x90b86b = 20) {
  const _0x2aeac7 = String(_0x20c7ef || "").toLowerCase().trim();
  if (!_0x2aeac7) {
    return [];
  }
  const _0x29baad = [];
  for (const _0x277fcb of VALID) {
    const _0x1bff78 = _0x277fcb.value.toLowerCase();
    const _0x27ae9a = String(_0x277fcb.city || "").toLowerCase();
    const _0x167de2 = String(_0x277fcb.group || "").toLowerCase();
    if (_0x1bff78.includes(_0x2aeac7) || _0x27ae9a.includes(_0x2aeac7) || _0x167de2.includes(_0x2aeac7)) {
      _0x29baad.push(_0x277fcb.value);
      if (_0x29baad.length >= _0x90b86b) {
        break;
      }
    }
  }
  return _0x29baad;
}
function listRegions() {
  const _0x6072 = {};
  for (const _0x4095a3 of VALID) {
    if (_0x4095a3.group === "Etc") {
      continue;
    }
    _0x6072[_0x4095a3.group] = (_0x6072[_0x4095a3.group] || 0) + 1;
  }
  return Object.entries(_0x6072).sort((_0x2da939, _0x29207a) => _0x2da939[0].localeCompare(_0x29207a[0]));
}
function listByRegion(_0x400340, _0x2bb3ae = 80) {
  const _0x478354 = String(_0x400340 || "").toLowerCase().trim();
  if (!_0x478354) {
    return [];
  }
  const _0x32bc8c = [];
  for (const _0x6d56c4 of VALID) {
    if (_0x6d56c4.group === "Etc") {
      continue;
    }
    if (String(_0x6d56c4.group || "").toLowerCase() === _0x478354) {
      _0x32bc8c.push(_0x6d56c4.value);
      if (_0x32bc8c.length >= _0x2bb3ae) {
        break;
      }
    }
  }
  return _0x32bc8c;
}
function tzOffsetMinutes(_0x1626f4, _0x190dee = new Date()) {
  try {
    const _0x279ab4 = new Intl.DateTimeFormat("en-US", {
      timeZone: _0x1626f4,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
    const _0x4233cf = {};
    for (const _0x406e95 of _0x279ab4.formatToParts(_0x190dee)) {
      _0x4233cf[_0x406e95.type] = _0x406e95.value;
    }
    const _0x2b5a24 = _0x4233cf.hour === "24" ? 0 : Number(_0x4233cf.hour);
    const _0x5d6b0a = Date.UTC(Number(_0x4233cf.year), Number(_0x4233cf.month) - 1, Number(_0x4233cf.day), _0x2b5a24, Number(_0x4233cf.minute), Number(_0x4233cf.second));
    return Math.round((_0x5d6b0a - _0x190dee.getTime()) / 60000);
  } catch (_0x139419) {
    return 0;
  }
}
function currentOffset(_0x26fac2, _0x3039f4 = new Date()) {
  if (!isValidTz(_0x26fac2)) {
    return null;
  }
  const _0x446d21 = tzOffsetMinutes(_0x26fac2, _0x3039f4);
  const _0x19e723 = _0x446d21 >= 0 ? "+" : "-";
  const _0x5e5721 = Math.abs(_0x446d21);
  const _0x4ea21c = String(Math.floor(_0x5e5721 / 60)).padStart(2, "0");
  const _0x1dd02f = String(_0x5e5721 % 60).padStart(2, "0");
  return "UTC" + _0x19e723 + _0x4ea21c + ":" + _0x1dd02f;
}
function formatTime(_0x8fbf0a, _0x308853 = new Date()) {
  if (!isValidTz(_0x8fbf0a)) {
    return null;
  }
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: _0x8fbf0a,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(_0x308853);
  } catch (_0x15c960) {
    return null;
  }
}
function formatTimeShort(_0x42082d, _0x2a750a = new Date()) {
  if (!isValidTz(_0x42082d)) {
    return null;
  }
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: _0x42082d,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(_0x2a750a);
  } catch (_0x373105) {
    return null;
  }
}
function formatDate(_0x7c77ab, _0x3e3a0d = new Date()) {
  if (!isValidTz(_0x7c77ab)) {
    return null;
  }
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: _0x7c77ab,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(_0x3e3a0d);
  } catch (_0x10bcc5) {
    return null;
  }
}
function formatFull(_0x3dc9e9, _0x208926 = new Date()) {
  if (!isValidTz(_0x3dc9e9)) {
    return null;
  }
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: _0x3dc9e9,
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(_0x208926);
  } catch (_0x1fe3cc) {
    return null;
  }
}
function convertWallTime(_0x1a1e2b, _0x16a495, _0x57dbbd = "UTC", _0x516eb2 = null) {
  const _0x2f9076 = String(_0x1a1e2b || "").trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!_0x2f9076) {
    return null;
  }
  const _0x30ed68 = Number(_0x2f9076[1]);
  const _0x2cc5b6 = Number(_0x2f9076[2]);
  const _0x34436e = Number(_0x2f9076[3] || 0);
  if (_0x30ed68 > 23 || _0x2cc5b6 > 59 || _0x34436e > 59) {
    return null;
  }
  if (!isValidTz(_0x57dbbd) || !isValidTz(_0x16a495)) {
    return null;
  }
  const _0x33c5bc = _0x516eb2 ? new Date(_0x516eb2) : new Date();
  const _0x190746 = new Intl.DateTimeFormat("en-CA", {
    timeZone: _0x57dbbd,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });
  const [_0xac015c, _0x59ff9f, _0x5752e9] = _0x190746.format(_0x33c5bc).split("-").map(Number);
  let _0x1176a8 = Date.UTC(_0xac015c, _0x59ff9f - 1, _0x5752e9, _0x30ed68, _0x2cc5b6, _0x34436e);
  for (let _0x1d1cf1 = 0; _0x1d1cf1 < 3; _0x1d1cf1++) {
    const _0x337c72 = tzOffsetMinutes(_0x57dbbd, new Date(_0x1176a8)) * 60000;
    const _0x2a861f = Date.UTC(_0xac015c, _0x59ff9f - 1, _0x5752e9, _0x30ed68, _0x2cc5b6, _0x34436e) - _0x337c72;
    if (_0x2a861f === _0x1176a8) {
      break;
    }
    _0x1176a8 = _0x2a861f;
  }
  const _0x299f06 = new Date(_0x1176a8);
  return {
    input: {
      hh: _0x30ed68,
      mm: _0x2cc5b6,
      tz: _0x57dbbd
    },
    output: {
      time: formatTimeShort(_0x16a495, _0x299f06),
      date: formatDate(_0x16a495, _0x299f06),
      tz: _0x16a495,
      offset: currentOffset(_0x16a495, _0x299f06)
    },
    utcISO: _0x299f06.toISOString()
  };
}
function stats() {
  const _0x45527e = loadLocal();
  return {
    masterTotal: MASTER.length,
    validTotal: VALID.length,
    invalidTotal: MASTER.length - VALID.length,
    localUsers: Object.keys(_0x45527e).length,
    cloudEnabled: Boolean(TURSO_TOKEN) && TURSO_TOKEN !== "PASTE_YOUR_TURSO_TOKEN_HERE",
    cloudConnected: _tursoReady,
    cloudDead: _tursoDead,
    defaultTz: defaultTz()
  };
}
module.exports = {
  hydrate: hydrate,
  flush: flush,
  getTz: getTz,
  getTzOrDefault: getTzOrDefault,
  setTz: setTz,
  clearTz: clearTz,
  defaultTz: defaultTz,
  isValidTz: isValidTz,
  getEntry: getEntry,
  suggest: suggest,
  search: search,
  listRegions: listRegions,
  listByRegion: listByRegion,
  currentOffset: currentOffset,
  formatTime: formatTime,
  formatTimeShort: formatTimeShort,
  formatDate: formatDate,
  formatFull: formatFull,
  convertWallTime: convertWallTime,
  stats: stats,
  MASTER: MASTER,
  VALID: VALID
};