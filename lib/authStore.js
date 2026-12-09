const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
function getBaseDir() {
  const _0x253733 = get();
  if (!_0x253733 || !_0x253733.baseDir) {
    throw new Error("authStore: baseDir not in context");
  }
  return _0x253733.baseDir;
}
function getFile(_0x10e7e9) {
  const _0x39636c = getBaseDir();
  const _0x3dfeed = path.join(_0x39636c, "data");
  if (!fs.existsSync(_0x3dfeed)) {
    fs.mkdirSync(_0x3dfeed, {
      recursive: true
    });
  }
  return path.join(_0x3dfeed, _0x10e7e9);
}
const _num = _0x5ba2a2 => _0x5ba2a2 ? _0x5ba2a2.replace(/:[0-9]+/, "").replace(/@.+/, "") : "";
const _load = _0x55d4b7 => {
  try {
    if (!fs.existsSync(_0x55d4b7)) {
      return [];
    }
    const _0x3de1b7 = JSON.parse(fs.readFileSync(_0x55d4b7, "utf8"));
    if (!Array.isArray(_0x3de1b7)) {
      return [];
    }
    return _0x3de1b7.map(_0x7e13e3 => typeof _0x7e13e3 === "string" ? {
      num: _0x7e13e3.trim(),
      aliases: [_0x7e13e3.trim() + "@s.whatsapp.net"]
    } : _0x7e13e3).filter(_0x5241e3 => _0x5241e3.num.length >= 7);
  } catch {
    return [];
  }
};
const _save = (_0x589777, _0x51ed2f) => {
  try {
    fs.mkdirSync(path.dirname(_0x589777), {
      recursive: true
    });
    fs.writeFileSync(_0x589777, JSON.stringify(_0x51ed2f, null, 2));
    return true;
  } catch {
    return false;
  }
};
const _matches = (_0x5839ca, _0x48b8d6) => {
  if (!_0x48b8d6 || !_0x5839ca.num) {
    return false;
  }
  const _0x2b31b4 = _num(_0x48b8d6);
  return _0x2b31b4 === _0x5839ca.num;
};
const makeStore = _0x14ea12 => ({
  getEntries: () => _load(getFile(_0x14ea12)),
  getList: () => _load(getFile(_0x14ea12)).map(_0x98ad09 => _0x98ad09.num),
  match: _0x136a24 => _load(getFile(_0x14ea12)).some(_0x18da12 => _matches(_0x18da12, _0x136a24)),
  add: _0x1e3f85 => {
    const _0x47292b = getFile(_0x14ea12);
    const _0xe5d711 = _load(_0x47292b);
    if (_0xe5d711.some(_0x2644ab => _0x2644ab.num === _0x1e3f85)) {
      return false;
    }
    _0xe5d711.push({
      num: _0x1e3f85,
      aliases: [_0x1e3f85 + "@s.whatsapp.net"]
    });
    return _save(_0x47292b, _0xe5d711);
  },
  rem: _0x18bec9 => {
    const _0x1c8854 = getFile(_0x14ea12);
    const _0x14f54c = _load(_0x1c8854);
    const _0x71eee9 = _0x14f54c.filter(_0x1fcdbe => _0x1fcdbe.num !== _0x18bec9);
    if (_0x71eee9.length === _0x14f54c.length) {
      return false;
    }
    return _save(_0x1c8854, _0x71eee9);
  },
  clear: () => _save(getFile(_0x14ea12), []),
  saveList: _0x37356e => _save(getFile(_0x14ea12), _0x37356e.map(_0x3c59d7 => ({
    num: _0x3c59d7,
    aliases: [_0x3c59d7 + "@s.whatsapp.net"]
  }))),
  addAlias: (_0x454276, _0x59b461) => {
    const _0x1164d6 = getFile(_0x14ea12);
    const _0x38510d = _load(_0x1164d6);
    const _0x59b40d = _0x38510d.find(_0x2b7a39 => _0x2b7a39.num === _0x454276);
    if (!_0x59b40d) {
      return false;
    }
    const _0x2c6839 = _0x59b461.replace(/:[0-9]+@/, "@");
    if (_0x59b40d.aliases.includes(_0x2c6839)) {
      return false;
    }
    _0x59b40d.aliases.push(_0x2c6839);
    return _save(_0x1164d6, _0x38510d);
  }
});
const sudo = makeStore("sudo.json");
const gsudo = makeStore("gsudo.json");
const dmsudo = makeStore("dmsudo.json");
const banned = makeStore("banned.json");
const gban = makeStore("gban.json");
const dmban = makeStore("dmban.json");
module.exports = {
  getSudoList: sudo.getList,
  getSudoEntries: sudo.getEntries,
  matchSudo: sudo.match,
  addSudo: sudo.add,
  remSudo: sudo.rem,
  clearSudo: sudo.clear,
  saveSudoList: sudo.saveList,
  addSudoAlias: sudo.addAlias,
  getGSudoList: gsudo.getList,
  getGSudoEntries: gsudo.getEntries,
  matchGSudo: gsudo.match,
  addGSudo: gsudo.add,
  remGSudo: gsudo.rem,
  clearGSudo: gsudo.clear,
  addGSudoAlias: gsudo.addAlias,
  getDMSudoList: dmsudo.getList,
  getDMSudoEntries: dmsudo.getEntries,
  matchDMSudo: dmsudo.match,
  addDMSudo: dmsudo.add,
  remDMSudo: dmsudo.rem,
  clearDMSudo: dmsudo.clear,
  addDMSudoAlias: dmsudo.addAlias,
  getBannedList: banned.getList,
  getBannedEntries: banned.getEntries,
  matchBanned: banned.match,
  addBan: banned.add,
  remBan: banned.rem,
  clearBan: banned.clear,
  saveBannedList: banned.saveList,
  addBanAlias: banned.addAlias,
  getGBanList: gban.getList,
  matchGBan: gban.match,
  addGBan: gban.add,
  remGBan: gban.rem,
  clearGBan: gban.clear,
  getDMBanList: dmban.getList,
  matchDMBan: dmban.match,
  addDMBan: dmban.add,
  remDMBan: dmban.rem,
  clearDMBan: dmban.clear
};