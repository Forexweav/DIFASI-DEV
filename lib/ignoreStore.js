const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
function getBaseDir() {
  const _0x13dbee = get();
  if (!_0x13dbee || !_0x13dbee.baseDir) {
    return path.join(__dirname, "..");
  }
  return _0x13dbee.baseDir;
}
function getFile() {
  const _0x1a2c59 = getBaseDir();
  const _0x4179c6 = path.join(_0x1a2c59, "data");
  if (!fs.existsSync(_0x4179c6)) {
    fs.mkdirSync(_0x4179c6, {
      recursive: true
    });
  }
  return path.join(_0x4179c6, "ignorelist.json");
}
const getIgnoreList = () => {
  try {
    const _0x338d09 = getFile();
    if (!fs.existsSync(_0x338d09)) {
      return [];
    }
    const _0x2a0ede = JSON.parse(fs.readFileSync(_0x338d09, "utf8"));
    if (Array.isArray(_0x2a0ede)) {
      return _0x2a0ede;
    } else {
      return [];
    }
  } catch {
    return [];
  }
};
const saveIgnoreList = _0x20011a => {
  try {
    const _0x4c5de1 = getFile();
    fs.mkdirSync(path.dirname(_0x4c5de1), {
      recursive: true
    });
    fs.writeFileSync(_0x4c5de1, JSON.stringify(_0x20011a, null, 2));
    return true;
  } catch {
    return false;
  }
};
const addIgnore = _0x3eea80 => {
  const _0x844ace = getIgnoreList();
  if (_0x844ace.includes(_0x3eea80)) {
    return false;
  }
  _0x844ace.push(_0x3eea80);
  saveIgnoreList(_0x844ace);
  return true;
};
const removeIgnore = _0x5a497f => {
  const _0x25c4a0 = getIgnoreList();
  const _0x471862 = _0x25c4a0.filter(_0xc6f97a => _0xc6f97a !== _0x5a497f);
  if (_0x471862.length === _0x25c4a0.length) {
    return false;
  }
  saveIgnoreList(_0x471862);
  return true;
};
const clearIgnore = () => {
  saveIgnoreList([]);
};
const isIgnored = _0x1d2723 => {
  return getIgnoreList().includes(_0x1d2723);
};
module.exports = {
  getIgnoreList: getIgnoreList,
  saveIgnoreList: saveIgnoreList,
  addIgnore: addIgnore,
  removeIgnore: removeIgnore,
  clearIgnore: clearIgnore,
  isIgnored: isIgnored
};