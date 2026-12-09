const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
function getBaseDir() {
  const _0x1634c3 = get();
  return _0x1634c3.baseDir || path.join(__dirname, "..");
}
function getSettingsPath() {
  return path.join(getBaseDir(), "src", "customChats.json");
}
function ensureDir(_0x2f84ca) {
  const _0x4c2b53 = path.dirname(_0x2f84ca);
  if (!fs.existsSync(_0x4c2b53)) {
    fs.mkdirSync(_0x4c2b53, {
      recursive: true
    });
  }
}
function loadCustomChats() {
  try {
    const _0x19822e = getSettingsPath();
    if (!fs.existsSync(_0x19822e)) {
      return [];
    }
    return JSON.parse(fs.readFileSync(_0x19822e, "utf8"));
  } catch (_0x535df4) {
    return [];
  }
}
function addCustomChat(_0x4000c5) {
  const _0x473fc5 = getSettingsPath();
  ensureDir(_0x473fc5);
  const _0x1a2366 = loadCustomChats();
  if (!_0x1a2366.includes(_0x4000c5)) {
    _0x1a2366.push(_0x4000c5);
    fs.writeFileSync(_0x473fc5, JSON.stringify(_0x1a2366, null, 2));
    return true;
  }
  return false;
}
function removeCustomChat(_0x2b1d30) {
  const _0x3f6365 = getSettingsPath();
  const _0x481f4f = loadCustomChats();
  const _0x15ed0e = _0x481f4f.indexOf(_0x2b1d30);
  if (_0x15ed0e !== -1) {
    _0x481f4f.splice(_0x15ed0e, 1);
    fs.writeFileSync(_0x3f6365, JSON.stringify(_0x481f4f, null, 2));
    return true;
  }
  return false;
}
function clearCustomChats() {
  const _0x465c28 = getSettingsPath();
  ensureDir(_0x465c28);
  fs.writeFileSync(_0x465c28, JSON.stringify([], null, 2));
}
module.exports = {
  loadCustomChats: loadCustomChats,
  addCustomChat: addCustomChat,
  removeCustomChat: removeCustomChat,
  clearCustomChats: clearCustomChats
};