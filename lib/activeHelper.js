const fs = require("fs");
const path = require("path");
const {
  jidToNum
} = require("./utils");
const {
  get
} = require("./configContext");
const logger = require("./logger");
const getBaseDir = () => {
  const _0xad9015 = get();
  return _0xad9015.baseDir || path.join(__dirname, "..");
};
const getCounterDir = () => {
  return path.join(getBaseDir(), "groupstore", "messagecount");
};
const pendingKicksMap = new Map();
function getPendingKicksMap() {
  const _0x577910 = getBaseDir();
  if (!pendingKicksMap.has(_0x577910)) {
    pendingKicksMap.set(_0x577910, new Map());
  }
  return pendingKicksMap.get(_0x577910);
}
const ensureDir = () => {
  const _0x10bc85 = getCounterDir();
  if (!fs.existsSync(_0x10bc85)) {
    fs.mkdirSync(_0x10bc85, {
      recursive: true
    });
  }
};
const getCounterFile = _0x2a1a6f => {
  ensureDir();
  return path.join(getCounterDir(), _0x2a1a6f + ".json");
};
const getSettingsFile = _0x40ec85 => {
  ensureDir();
  return path.join(getCounterDir(), _0x40ec85 + "_settings.json");
};
const cleanNum = _0x2f8a58 => {
  if (!_0x2f8a58) {
    return "";
  }
  return String(_0x2f8a58).replace(/[^0-9]/g, "");
};
const normalizeJid = _0x4d417d => {
  if (!_0x4d417d) {
    return "";
  }
  return String(_0x4d417d).replace(/:[0-9]+/, "").toLowerCase();
};
const ensureProperJid = _0x1662a4 => {
  if (!_0x1662a4) {
    return null;
  }
  if (_0x1662a4.endsWith("@s.whatsapp.net")) {
    return _0x1662a4;
  }
  if (_0x1662a4.endsWith("@lid")) {
    return null;
  }
  if (_0x1662a4.includes("@")) {
    const _0x442aad = _0x1662a4.split("@")[0].replace(/:/g, "");
    return _0x442aad + "@s.whatsapp.net";
  }
  return _0x1662a4 + "@s.whatsapp.net";
};
const isActive = _0x3125a8 => {
  try {
    const _0x1f6a22 = getSettingsFile(_0x3125a8);
    if (!fs.existsSync(_0x1f6a22)) {
      return false;
    }
    const _0x4e57cc = JSON.parse(fs.readFileSync(_0x1f6a22, "utf8"));
    return _0x4e57cc.active === true;
  } catch {
    return false;
  }
};
const setActive = (_0x3fa0c1, _0x1bb6bc) => {
  try {
    const _0x2a78c6 = getSettingsFile(_0x3fa0c1);
    if (!_0x1bb6bc) {
      const _0x45e225 = getCounterFile(_0x3fa0c1);
      if (fs.existsSync(_0x45e225)) {
        fs.unlinkSync(_0x45e225);
      }
      if (fs.existsSync(_0x2a78c6)) {
        fs.unlinkSync(_0x2a78c6);
      }
      logger.info("Active counter cleared for " + _0x3fa0c1);
      return true;
    }
    fs.writeFileSync(_0x2a78c6, JSON.stringify({
      active: true,
      startedAt: Date.now()
    }, null, 2));
    logger.info("Active counter enabled for " + _0x3fa0c1);
    return true;
  } catch (_0x127dd3) {
    logger.error("Active counter setActive error: " + _0x127dd3.message);
    return false;
  }
};
const incrementCount = (_0x423aac, _0x4b11e4) => {
  if (!isActive(_0x423aac)) {
    return false;
  }
  try {
    const _0x1e54ac = ensureProperJid(_0x4b11e4);
    if (!_0x1e54ac) {
      logger.debug("Skipping count for invalid JID: " + _0x4b11e4);
      return false;
    }
    const _0x70d442 = getCounterFile(_0x423aac);
    const _0x447d4d = cleanNum(jidToNum(_0x1e54ac));
    if (!_0x447d4d) {
      return false;
    }
    let _0x1e94e3 = {};
    if (fs.existsSync(_0x70d442)) {
      _0x1e94e3 = JSON.parse(fs.readFileSync(_0x70d442, "utf8"));
    }
    if (!_0x1e94e3[_0x447d4d]) {
      _0x1e94e3[_0x447d4d] = {
        count: 0,
        firstSeen: Date.now(),
        jid: _0x1e54ac
      };
    }
    _0x1e94e3[_0x447d4d].count++;
    _0x1e94e3[_0x447d4d].lastActive = Date.now();
    _0x1e94e3[_0x447d4d].jid = _0x1e54ac;
    fs.writeFileSync(_0x70d442, JSON.stringify(_0x1e94e3, null, 2));
    return true;
  } catch (_0x2fbe29) {
    logger.error("Active counter increment error: " + _0x2fbe29.message);
    return false;
  }
};
const getData = _0x1e2333 => {
  try {
    const _0x4dd05d = getCounterFile(_0x1e2333);
    if (!fs.existsSync(_0x4dd05d)) {
      return {};
    }
    return JSON.parse(fs.readFileSync(_0x4dd05d, "utf8"));
  } catch {
    return {};
  }
};
const getSortedActive = _0xbdd998 => {
  const _0x2ca976 = getData(_0xbdd998);
  return Object.entries(_0x2ca976).map(([_0x421781, _0x4253ff]) => ({
    num: cleanNum(_0x421781),
    jid: _0x4253ff.jid || cleanNum(_0x421781) + "@s.whatsapp.net",
    count: _0x4253ff.count || 0,
    ..._0x4253ff
  })).sort((_0x253a20, _0x562a0d) => _0x562a0d.count - _0x253a20.count);
};
const getInactiveUsers = async (_0x5b318c, _0x2551e0) => {
  try {
    const _0x2069ad = getData(_0x2551e0);
    const _0xb7f254 = new Set(Object.keys(_0x2069ad).map(cleanNum));
    const _0x91d638 = await _0x5b318c.groupMetadata(_0x2551e0);
    const _0x8f59fb = cleanNum(jidToNum(_0x5b318c.user.id));
    return _0x91d638.participants.filter(_0x499403 => {
      const _0x2560cb = cleanNum(jidToNum(_0x499403.id));
      return !_0xb7f254.has(_0x2560cb) && _0x2560cb !== _0x8f59fb;
    }).map(_0x31bc8f => ({
      num: cleanNum(jidToNum(_0x31bc8f.id)),
      jid: _0x31bc8f.id,
      inactive: true
    }));
  } catch (_0x4b0de1) {
    logger.error("getInactiveUsers error: " + _0x4b0de1.message);
    return [];
  }
};
const getAllParticipantsRanked = async (_0x2f9ff7, _0x140a44) => {
  try {
    const _0x2933c7 = await _0x2f9ff7.groupMetadata(_0x140a44);
    const _0xf6fc0b = cleanNum(jidToNum(_0x2f9ff7.user.id));
    const _0x4df4e5 = getSortedActive(_0x140a44);
    const _0x2e86d8 = new Set(_0x4df4e5.map(_0xc03ea7 => _0xc03ea7.num));
    const _0x371b40 = _0x2933c7.participants.filter(_0x54252d => {
      const _0x1427b8 = cleanNum(jidToNum(_0x54252d.id));
      return !_0x2e86d8.has(_0x1427b8) && _0x1427b8 !== _0xf6fc0b;
    }).map(_0x631fb7 => ({
      num: cleanNum(jidToNum(_0x631fb7.id)),
      jid: _0x631fb7.id,
      count: 0,
      inactive: true
    })).sort(() => Math.random() - 0.5);
    return [..._0x4df4e5, ..._0x371b40];
  } catch (_0x3e6980) {
    logger.error("getAllParticipantsRanked error: " + _0x3e6980.message);
    return [];
  }
};
const getTopActive = (_0xb854a9, _0x4dcd57 = 5) => {
  return getSortedActive(_0xb854a9).slice(0, _0x4dcd57);
};
const pauseAndClear = _0xeefbed => {
  try {
    const _0x431241 = getSettingsFile(_0xeefbed);
    if (fs.existsSync(_0x431241)) {
      const _0x1cdc8a = JSON.parse(fs.readFileSync(_0x431241, "utf8"));
      _0x1cdc8a.active = false;
      _0x1cdc8a.paused = true;
      _0x1cdc8a.pausedAt = Date.now();
      fs.writeFileSync(_0x431241, JSON.stringify(_0x1cdc8a, null, 2));
    }
    logger.info("Active counter paused for " + _0xeefbed);
    return true;
  } catch (_0x27bbf7) {
    logger.error("pauseAndClear error: " + _0x27bbf7.message);
    return false;
  }
};
const isPaused = _0x2ca09f => {
  try {
    const _0x37d737 = getSettingsFile(_0x2ca09f);
    if (!fs.existsSync(_0x37d737)) {
      return false;
    }
    const _0x34fc21 = JSON.parse(fs.readFileSync(_0x37d737, "utf8"));
    return _0x34fc21.paused === true;
  } catch {
    return false;
  }
};
const setPendingKick = (_0x56f0e8, _0x4c18ea) => getPendingKicksMap().set(_0x56f0e8, _0x4c18ea);
const getPendingKick = _0x1c0467 => getPendingKicksMap().get(_0x1c0467);
const removePendingKick = _0x1a1185 => getPendingKicksMap().delete(_0x1a1185);
const hasPendingKick = _0x379cd7 => getPendingKicksMap().has(_0x379cd7);
module.exports = {
  isActive: isActive,
  setActive: setActive,
  incrementCount: incrementCount,
  getData: getData,
  getSortedActive: getSortedActive,
  getInactiveUsers: getInactiveUsers,
  getAllParticipantsRanked: getAllParticipantsRanked,
  getTopActive: getTopActive,
  pauseAndClear: pauseAndClear,
  isPaused: isPaused,
  setPendingKick: setPendingKick,
  getPendingKick: getPendingKick,
  removePendingKick: removePendingKick,
  hasPendingKick: hasPendingKick,
  cleanNum: cleanNum,
  normalizeJid: normalizeJid
};