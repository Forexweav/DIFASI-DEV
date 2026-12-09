const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
const defaults = require("../defaults");
const {
  getBotAdminFromStore,
  getSenderAdminFromStore,
  saveGroupStore
} = require("../functions/baileysStore");
function getBaseDir() {
  const _0x441f7b = get();
  return _0x441f7b.baseDir || path.join(__dirname, "..");
}
const groupCacheMap = new Map();
const CACHE_TTL_MS = 180000;
function getGroupCache() {
  const _0x539b74 = getBaseDir();
  if (!groupCacheMap.has(_0x539b74)) {
    groupCacheMap.set(_0x539b74, new Map());
  }
  return groupCacheMap.get(_0x539b74);
}
const getGroupMetaCached = async (_0x10d21e, _0x3d4fb1) => {
  const _0x4a147b = getGroupCache();
  const _0x82ca6e = _0x4a147b.get(_0x3d4fb1);
  const _0x3bfd46 = Date.now();
  if (_0x82ca6e && _0x3bfd46 - _0x82ca6e.ts < CACHE_TTL_MS) {
    return _0x82ca6e.meta;
  }
  try {
    const _0x2b19d4 = await _0x10d21e.groupMetadata(_0x3d4fb1);
    _0x4a147b.set(_0x3d4fb1, {
      meta: _0x2b19d4,
      ts: _0x3bfd46
    });
    return _0x2b19d4;
  } catch (_0x579574) {
    if (_0x82ca6e) {
      return _0x82ca6e.meta;
    }
    return null;
  }
};
const updateGroupCache = (_0x3f65e2, _0x5a005e) => {
  getGroupCache().set(_0x3f65e2, {
    meta: _0x5a005e,
    ts: Date.now()
  });
};
const invalidateGroupCache = _0x1b81ca => {
  getGroupCache().delete(_0x1b81ca);
};
const patchGroupCacheParticipants = (_0x41ffb8, _0x209af5) => {
  const _0xf1f27 = getGroupCache().get(_0x41ffb8);
  if (!_0xf1f27) {
    return;
  }
  const _0x3d6b87 = _0xf1f27.meta;
  if (!_0x3d6b87 || !Array.isArray(_0x3d6b87.participants)) {
    return;
  }
  _0x209af5(_0x3d6b87.participants);
  _0xf1f27.ts = Date.now();
};
const formatUptime = _0x3a3821 => {
  const _0x2f1971 = Math.floor(_0x3a3821 / 86400);
  const _0x1c853a = Math.floor(_0x3a3821 % 86400 / 3600);
  const _0x429d98 = Math.floor(_0x3a3821 % 3600 / 60);
  const _0x732429 = Math.floor(_0x3a3821 % 60);
  const _0x374a4e = [];
  if (_0x2f1971) {
    _0x374a4e.push(_0x2f1971 + "d");
  }
  if (_0x1c853a) {
    _0x374a4e.push(_0x1c853a + "h");
  }
  if (_0x429d98) {
    _0x374a4e.push(_0x429d98 + "m");
  }
  _0x374a4e.push(_0x732429 + "s");
  return _0x374a4e.join(" ");
};
const formatBytes = _0x3280bd => {
  if (_0x3280bd === 0) {
    return "0 B";
  }
  const _0x249d1b = 1024;
  const _0x30b501 = ["B", "KB", "MB", "GB"];
  const _0x5b1dc7 = Math.floor(Math.log(_0x3280bd) / Math.log(_0x249d1b));
  return parseFloat((_0x3280bd / Math.pow(_0x249d1b, _0x5b1dc7)).toFixed(2)) + " " + _0x30b501[_0x5b1dc7];
};
const getNairobiTime = () => {
  return new Date().toLocaleString("en-KE", {
    timeZone: "Africa/Nairobi",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
};
const sleep = _0x1d1fcf => new Promise(_0x525b2c => setTimeout(_0x525b2c, _0x1d1fcf));
const randInt = (_0xca77da, _0x292260) => Math.floor(Math.random() * (_0x292260 - _0xca77da + 1)) + _0xca77da;
const randItem = _0x3c1779 => _0x3c1779[Math.floor(Math.random() * _0x3c1779.length)];
const isValidJid = _0x584185 => /^\d+@(s\.whatsapp\.net|g\.us)$/.test(_0x584185);
const jidToNum = _0x1aa87d => {
  if (!_0x1aa87d) {
    return "";
  }
  return _0x1aa87d.replace(/:[0-9]+/, "").replace(/@.+/, "");
};
const numToJid = _0x3bbdb4 => {
  const _0x260a8a = _0x3bbdb4.replace(/[^0-9]/g, "");
  return _0x260a8a + "@s.whatsapp.net";
};
const extractJidForms = _0x370cdd => {
  if (!_0x370cdd) {
    return {
      full: "",
      base: "",
      numeric: ""
    };
  }
  const _0x4b6424 = _0x370cdd;
  const _0x33b9c4 = _0x370cdd.includes("@") ? _0x370cdd.split("@")[0] : _0x370cdd;
  const _0x469786 = _0x33b9c4.includes(":") ? _0x33b9c4.split(":")[0] : _0x33b9c4;
  return {
    full: _0x4b6424,
    base: _0x33b9c4,
    numeric: _0x469786
  };
};
function isAdminInParticipants(_0x1602c2, _0x3ed554, _0x5e86c1) {
  if (!Array.isArray(_0x1602c2)) {
    return false;
  }
  const _0x760f48 = extractJidForms(_0x3ed554);
  const _0x3a10f2 = extractJidForms(_0x5e86c1);
  return _0x1602c2.some(_0xa365fd => {
    const _0x2ad2ab = extractJidForms(_0xa365fd.id || "");
    const _0xf8b8b1 = extractJidForms(_0xa365fd.lid || "");
    const _0x4e0c68 = _0x760f48.full && _0x760f48.full === _0x2ad2ab.full || _0x760f48.full && _0x760f48.full === _0xf8b8b1.full || _0x3a10f2.full && _0x3a10f2.full === _0xf8b8b1.full || _0x3a10f2.numeric && _0x3a10f2.numeric === _0xf8b8b1.numeric || _0x3a10f2.base && _0x3a10f2.base === _0xf8b8b1.numeric || _0x760f48.numeric && _0x760f48.numeric === _0x2ad2ab.numeric || _0x760f48.numeric && _0x760f48.numeric === _0xf8b8b1.numeric || _0x760f48.numeric && _0x760f48.numeric === (_0xa365fd.phoneNumber ? _0xa365fd.phoneNumber.split("@")[0] : "");
    return _0x4e0c68 && (_0xa365fd.admin === "admin" || _0xa365fd.admin === "superadmin");
  });
}
const isBotAdmin = async (_0x3da93c, _0x4db1cb, _0x46dc66 = false) => {
  const _0x442595 = getBaseDir();
  const _0x2ecc0 = _0x3da93c.user?.id || "";
  const _0x580bda = _0x3da93c.user?.lid || "";
  if (_0x46dc66) {
    try {
      const _0x1e6ccd = await _0x3da93c.groupMetadata(_0x4db1cb);
      const _0x4fdc7f = _0x1e6ccd.participants || [];
      updateGroupCache(_0x4db1cb, _0x1e6ccd);
      saveGroupStore(_0x442595, _0x4db1cb, _0x4fdc7f);
      return isAdminInParticipants(_0x4fdc7f, _0x2ecc0, _0x580bda);
    } catch (_0x30e487) {
      return false;
    }
  }
  const _0x58cc03 = getBotAdminFromStore(_0x442595, _0x4db1cb, _0x2ecc0, _0x580bda);
  if (_0x58cc03 !== null) {
    return _0x58cc03;
  }
  const _0x192380 = await getGroupMetaCached(_0x3da93c, _0x4db1cb);
  if (!_0x192380) {
    return false;
  }
  const _0x136e10 = _0x192380.participants || [];
  saveGroupStore(_0x442595, _0x4db1cb, _0x136e10);
  return isAdminInParticipants(_0x136e10, _0x2ecc0, _0x580bda);
};
const isSenderAdmin = async (_0x23a6ff, _0x219b57, _0x44766a) => {
  const _0x523662 = getBaseDir();
  const _0x264903 = getSenderAdminFromStore(_0x523662, _0x219b57, _0x44766a);
  if (_0x264903 !== null) {
    return _0x264903;
  }
  const _0xc6eada = await getGroupMetaCached(_0x23a6ff, _0x219b57);
  if (!_0xc6eada) {
    return false;
  }
  const _0x7872cc = _0xc6eada.participants || [];
  saveGroupStore(_0x523662, _0x219b57, _0x7872cc);
  const _0x289a3f = extractJidForms(_0x44766a);
  return _0x7872cc.some(_0x116287 => {
    const _0x55144d = extractJidForms(_0x116287.id || "");
    const _0x578019 = extractJidForms(_0x116287.lid || "");
    const _0x5bfe81 = _0x289a3f.full === _0x55144d.full || _0x289a3f.full === _0x578019.full || _0x289a3f.numeric === _0x55144d.numeric || _0x289a3f.numeric === _0x578019.numeric || _0x289a3f.base === _0x55144d.numeric || _0x289a3f.numeric === (_0x116287.phoneNumber ? _0x116287.phoneNumber.split("@")[0] : "");
    return _0x5bfe81 && (_0x116287.admin === "admin" || _0x116287.admin === "superadmin");
  });
};
const getGroupSettings = _0x535ba4 => {
  try {
    const _0x589b2e = getBaseDir();
    const _0x39bd36 = path.join(_0x589b2e, "groupstore", _0x535ba4);
    const _0x596664 = path.join(_0x39bd36, "groupsettings.json");
    if (!fs.existsSync(_0x596664)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x596664, "utf8"));
  } catch {
    return {};
  }
};
const saveGroupSettings = (_0x56d8d4, _0x2bb8e2) => {
  try {
    const _0x3d0b68 = getBaseDir();
    const _0x46175e = path.join(_0x3d0b68, "groupstore", _0x56d8d4);
    if (!fs.existsSync(_0x46175e)) {
      fs.mkdirSync(_0x46175e, {
        recursive: true
      });
    }
    const _0xcd6c5c = path.join(_0x46175e, "groupsettings.json");
    const _0x28c546 = getGroupSettings(_0x56d8d4);
    fs.writeFileSync(_0xcd6c5c, JSON.stringify({
      ..._0x28c546,
      ..._0x2bb8e2
    }, null, 2));
    return true;
  } catch {
    return false;
  }
};
const getWarns = _0x552470 => {
  try {
    const _0x5cbdcd = getBaseDir();
    const _0x4fda1b = path.join(_0x5cbdcd, "groupstore", _0x552470, "warns.json");
    if (!fs.existsSync(_0x4fda1b)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x4fda1b, "utf8"));
  } catch {
    return {};
  }
};
const saveWarns = (_0x3824ee, _0x13a252) => {
  try {
    const _0x1a41fd = getBaseDir();
    const _0x555396 = path.join(_0x1a41fd, "groupstore", _0x3824ee);
    if (!fs.existsSync(_0x555396)) {
      fs.mkdirSync(_0x555396, {
        recursive: true
      });
    }
    fs.writeFileSync(path.join(_0x555396, "warns.json"), JSON.stringify(_0x13a252, null, 2));
    return true;
  } catch {
    return false;
  }
};
const addWarn = (_0x432de3, _0x25fd96, _0x329bb5 = "violation") => {
  const _0x4ef694 = getWarns(_0x432de3);
  if (!_0x4ef694[_0x25fd96]) {
    _0x4ef694[_0x25fd96] = {};
  }
  if (!_0x4ef694[_0x25fd96][_0x329bb5]) {
    _0x4ef694[_0x25fd96][_0x329bb5] = {
      count: 0
    };
  }
  _0x4ef694[_0x25fd96][_0x329bb5].count++;
  saveWarns(_0x432de3, _0x4ef694);
  return _0x4ef694[_0x25fd96][_0x329bb5].count;
};
const getWarnCount = (_0x1cc693, _0x23bb57, _0x159706 = null) => {
  const _0x334abb = getWarns(_0x1cc693);
  if (!_0x334abb[_0x23bb57]) {
    return 0;
  }
  if (_0x159706) {
    return _0x334abb[_0x23bb57][_0x159706]?.count || 0;
  }
  return Object.values(_0x334abb[_0x23bb57]).reduce((_0x36caee, _0x2337ee) => _0x36caee + (_0x2337ee.count || 0), 0);
};
const resetWarns = (_0x4f6abd, _0x4774cb, _0x209562 = null) => {
  const _0x34bdc7 = getWarns(_0x4f6abd);
  if (!_0x34bdc7[_0x4774cb]) {
    return;
  }
  if (_0x209562) {
    delete _0x34bdc7[_0x4774cb][_0x209562];
    if (Object.keys(_0x34bdc7[_0x4774cb]).length === 0) {
      delete _0x34bdc7[_0x4774cb];
    }
  } else {
    delete _0x34bdc7[_0x4774cb];
  }
  saveWarns(_0x4f6abd, _0x34bdc7);
};
const setWarnCount = (_0x3a064b, _0xf066a, _0x2d6651) => {
  const _0x163efe = getWarns(_0x3a064b);
  if (_0x2d6651 <= 0) {
    delete _0x163efe[_0xf066a];
  } else {
    if (!_0x163efe[_0xf066a]) {
      _0x163efe[_0xf066a] = {};
    }
    if (!_0x163efe[_0xf066a].violation) {
      _0x163efe[_0xf066a].violation = {
        count: 0
      };
    }
    _0x163efe[_0xf066a].violation.count = _0x2d6651;
  }
  saveWarns(_0x3a064b, _0x163efe);
  return true;
};
const getEconomy = () => {
  try {
    const _0x4f4719 = getBaseDir();
    const _0x1ed785 = path.join(_0x4f4719, "data", "economy.json");
    if (!fs.existsSync(_0x1ed785)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x1ed785, "utf8"));
  } catch {
    return {};
  }
};
const saveEconomy = _0x44d0c3 => {
  try {
    const _0x1ab472 = getBaseDir();
    const _0x508766 = path.join(_0x1ab472, "data", "economy.json");
    fs.writeFileSync(_0x508766, JSON.stringify(_0x44d0c3, null, 2));
    return true;
  } catch {
    return false;
  }
};
const getBalance = _0x3735a8 => {
  const _0x4da7ab = get();
  const _0x513e7e = _0x4da7ab.config || {};
  const _0x1fdb16 = _0x513e7e.startingBalance ?? defaults.startingBalance;
  const _0x55e12a = getEconomy();
  if (!_0x55e12a[_0x3735a8]) {
    _0x55e12a[_0x3735a8] = {
      balance: _0x1fdb16,
      lastDaily: null,
      lastWork: null
    };
    saveEconomy(_0x55e12a);
  }
  return _0x55e12a[_0x3735a8];
};
const setBalance = (_0x5538ca, _0x4cc719) => {
  const _0x14f005 = get();
  const _0x298ee3 = _0x14f005.config || {};
  const _0x5a017f = _0x298ee3.startingBalance ?? defaults.startingBalance;
  const _0x18b400 = getEconomy();
  if (!_0x18b400[_0x5538ca]) {
    _0x18b400[_0x5538ca] = {
      balance: _0x5a017f,
      lastDaily: null,
      lastWork: null
    };
  }
  _0x18b400[_0x5538ca].balance = _0x4cc719;
  saveEconomy(_0x18b400);
};
const readData = _0x2b95a8 => {
  try {
    const _0x43ee8f = getBaseDir();
    const _0x2f6e3c = path.join(_0x43ee8f, "data", _0x2b95a8);
    if (!fs.existsSync(_0x2f6e3c)) {
      return [];
    }
    return JSON.parse(fs.readFileSync(_0x2f6e3c, "utf8"));
  } catch {
    return [];
  }
};
const isSingleEmoji = _0x4a76d3 => {
  const _0x277004 = ["❤️‍🩹", "❤️‍🔥", "👋🏾", "🤲🏾"];
  if (_0x277004.some(_0x3a330c => _0x4a76d3.includes(_0x3a330c))) {
    return false;
  }
  const _0x4f590c = [...new Intl.Segmenter().segment(_0x4a76d3)];
  return _0x4f590c.length === 1;
};
const mentionUser = _0x47e215 => "@" + jidToNum(_0x47e215);
module.exports = {
  formatUptime: formatUptime,
  formatBytes: formatBytes,
  getNairobiTime: getNairobiTime,
  sleep: sleep,
  randInt: randInt,
  randItem: randItem,
  isValidJid: isValidJid,
  jidToNum: jidToNum,
  numToJid: numToJid,
  extractJidForms: extractJidForms,
  isBotAdmin: isBotAdmin,
  isSenderAdmin: isSenderAdmin,
  getGroupSettings: getGroupSettings,
  saveGroupSettings: saveGroupSettings,
  getWarns: getWarns,
  saveWarns: saveWarns,
  addWarn: addWarn,
  getWarnCount: getWarnCount,
  resetWarns: resetWarns,
  setWarnCount: setWarnCount,
  getEconomy: getEconomy,
  saveEconomy: saveEconomy,
  getBalance: getBalance,
  setBalance: setBalance,
  readData: readData,
  isSingleEmoji: isSingleEmoji,
  mentionUser: mentionUser,
  getGroupMetaCached: getGroupMetaCached,
  updateGroupCache: updateGroupCache,
  invalidateGroupCache: invalidateGroupCache,
  patchGroupCacheParticipants: patchGroupCacheParticipants
};