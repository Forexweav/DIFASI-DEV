const {
  createClient
} = require("@libsql/client");
const config = require("../config");
const defaults = require("../defaults");
const path = require("path");
const TURSO_DB_URL = process.env.ECONOMY_DB_URL || "file:" + path.join(__dirname, "..", "data", "economy.db");
const TURSO_AUTH_TOKEN = process.env.ECONOMY_DB_TOKEN || undefined;
let db;
function getDB() {
  if (!db) {
    db = createClient({
      url: TURSO_DB_URL,
      authToken: TURSO_AUTH_TOKEN
    });
  }
  return db;
}
function getStartingBalance() {
  const _0x1009f0 = require("./configContext").get();
  const _0x517a08 = _0x1009f0?.config || config;
  return _0x517a08.startingBalance ?? (defaults.startingBalance || 1000);
}
function getUserLid(_0x67dac5) {
  if (!_0x67dac5) {
    return null;
  }
  if (typeof _0x67dac5 === "string") {
    return _0x67dac5.replace(/:[0-9]+@/, "@");
  }
  const _0x61a5cf = _0x67dac5.msg || _0x67dac5.message || _0x67dac5;
  const _0x3a5d73 = _0x61a5cf.key || {};
  const _0xcb5e91 = _0x3a5d73.remoteJid || _0x3a5d73.participant || _0x3a5d73.participantLid || _0x61a5cf.sender || _0x61a5cf.senderLid;
  if (_0xcb5e91) {
    return _0xcb5e91.replace(/:[0-9]+@/, "@");
  } else {
    return null;
  }
}
let initialized = false;
async function init() {
  if (initialized) {
    return;
  }
  const _0x3b0a29 = getDB();
  await _0x3b0a29.execute("\n    CREATE TABLE IF NOT EXISTS economy (\n      lid TEXT PRIMARY KEY,\n      balance INTEGER NOT NULL DEFAULT 0,\n      lastDaily TEXT,\n      lastWork TEXT,\n      lastRob TEXT,\n      lastWeekly TEXT,\n      lastMonthly TEXT\n    )\n  ");
  const _0x5e1507 = ["lastWeekly", "lastMonthly"];
  for (const _0x39722c of _0x5e1507) {
    try {
      await _0x3b0a29.execute("ALTER TABLE economy ADD COLUMN " + _0x39722c + " TEXT");
    } catch (_0x4cef16) {}
  }
  initialized = true;
}
async function getBalance(_0x58d465) {
  const _0x7e5eb1 = typeof _0x58d465 === "string" ? _0x58d465 : getUserLid(_0x58d465);
  if (!_0x7e5eb1) {
    throw new Error("No LID found");
  }
  await init();
  const _0x4f2f8c = getDB();
  const _0x3e0904 = await _0x4f2f8c.execute({
    sql: "SELECT * FROM economy WHERE lid = ?",
    args: [_0x7e5eb1]
  });
  if (_0x3e0904.rows.length > 0) {
    return _0x3e0904.rows[0];
  }
  const _0x27b562 = getStartingBalance();
  await _0x4f2f8c.execute({
    sql: "INSERT INTO economy (lid, balance) VALUES (?, ?)",
    args: [_0x7e5eb1, _0x27b562]
  });
  return {
    lid: _0x7e5eb1,
    balance: _0x27b562,
    lastDaily: null,
    lastWork: null,
    lastRob: null,
    lastWeekly: null,
    lastMonthly: null
  };
}
async function setBalance(_0xf629ed, _0x35c826) {
  const _0x24e597 = typeof _0xf629ed === "string" ? _0xf629ed : getUserLid(_0xf629ed);
  if (!_0x24e597) {
    throw new Error("No LID found");
  }
  await init();
  const _0x1a7821 = getDB();
  await _0x1a7821.execute({
    sql: "INSERT INTO economy (lid, balance) VALUES (?, ?)\n          ON CONFLICT(lid) DO UPDATE SET balance = excluded.balance",
    args: [_0x24e597, _0x35c826]
  });
}
async function addBalance(_0x1dc739, _0x2b91b0) {
  const _0x1dcd93 = typeof _0x1dc739 === "string" ? _0x1dc739 : getUserLid(_0x1dc739);
  if (!_0x1dcd93) {
    throw new Error("No LID found");
  }
  await getBalance(_0x1dcd93);
  const _0x2b7dbe = getDB();
  await _0x2b7dbe.execute({
    sql: "UPDATE economy SET balance = balance + ? WHERE lid = ?",
    args: [_0x2b91b0, _0x1dcd93]
  });
}
async function transfer(_0x3d8f0e, _0x31eabd, _0x4da8bc) {
  const _0x6a6ce2 = typeof _0x3d8f0e === "string" ? _0x3d8f0e : getUserLid(_0x3d8f0e);
  const _0x557019 = typeof _0x31eabd === "string" ? _0x31eabd : getUserLid(_0x31eabd);
  if (!_0x6a6ce2 || !_0x557019 || _0x6a6ce2 === _0x557019) {
    return false;
  }
  const _0x39fa5f = await getBalance(_0x6a6ce2);
  if (_0x39fa5f.balance < _0x4da8bc) {
    return false;
  }
  await addBalance(_0x6a6ce2, -_0x4da8bc);
  await addBalance(_0x557019, _0x4da8bc);
  return true;
}
async function getTopUsers(_0x16bda5 = 100) {
  await init();
  const _0x602b2d = getDB();
  const _0x3f289f = await _0x602b2d.execute({
    sql: "SELECT lid, balance FROM economy ORDER BY balance DESC LIMIT ?",
    args: [_0x16bda5]
  });
  return _0x3f289f.rows;
}
async function updateCooldown(_0x269e47, _0x17b232) {
  const _0x3a53fc = typeof _0x269e47 === "string" ? _0x269e47 : getUserLid(_0x269e47);
  if (!_0x3a53fc) {
    throw new Error("No LID found");
  }
  await init();
  const _0x27f0a6 = getDB();
  await _0x27f0a6.execute({
    sql: "UPDATE economy SET " + _0x17b232 + " = ? WHERE lid = ?",
    args: [new Date().toISOString(), _0x3a53fc]
  });
}
function getCooldownRemaining(_0x17e794, _0x36764c) {
  if (!_0x17e794) {
    return 0;
  }
  const _0x100fb2 = Date.now() - new Date(_0x17e794).getTime();
  return Math.max(0, _0x36764c - _0x100fb2);
}
async function getUserRank(_0x360ed5) {
  const _0x294946 = typeof _0x360ed5 === "string" ? _0x360ed5 : getUserLid(_0x360ed5);
  await init();
  const _0x3c77fd = getDB();
  const _0x3c6e51 = await _0x3c77fd.execute({
    sql: "SELECT COUNT(*) as rank FROM economy WHERE balance > (SELECT balance FROM economy WHERE lid = ?)",
    args: [_0x294946]
  });
  return _0x3c6e51.rows[0].rank + 1;
}
async function spin(_0x411566) {
  const _0x3b9b1c = typeof _0x411566 === "string" ? _0x411566 : getUserLid(_0x411566);
  if (!_0x3b9b1c) {
    throw new Error("No LID found");
  }
  await init();
  const _0x16f494 = Math.random();
  let _0x2fbd28 = false;
  let _0x2e4a3d = 0;
  let _0x206eb4 = false;
  if (_0x16f494 < 0.001) {
    _0x2fbd28 = true;
    _0x206eb4 = true;
    _0x2e4a3d = 10000;
  } else if (_0x16f494 < 0.1) {
    _0x2fbd28 = true;
    _0x2e4a3d = 100 + Math.floor(Math.random() * 501);
  }
  if (_0x2fbd28) {
    await addBalance(_0x3b9b1c, _0x2e4a3d);
  }
  return {
    won: _0x2fbd28,
    amount: _0x2e4a3d,
    jackpot: _0x206eb4
  };
}
module.exports = {
  getBalance: getBalance,
  setBalance: setBalance,
  addBalance: addBalance,
  transfer: transfer,
  getUserLid: getUserLid,
  getTopUsers: getTopUsers,
  getUserRank: getUserRank,
  updateCooldown: updateCooldown,
  getCooldownRemaining: getCooldownRemaining,
  spin: spin
};