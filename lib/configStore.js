const fs = require("fs");
const path = require("path");
const {
  get
} = require("./configContext");
const defaults = require("../defaults");
const cache = new Map();
function getBaseDir() {
  const _0x2e2f80 = get();
  return _0x2e2f80.baseDir || path.join(__dirname, "..");
}
function getConfigPath(_0x354563) {
  return path.join(_0x354563, "config.json");
}
function loadConfig(_0x17a945) {
  if (cache.has(_0x17a945)) {
    return cache.get(_0x17a945);
  }
  const _0x500307 = getConfigPath(_0x17a945);
  let _0x5a77d4 = {
    ...defaults
  };
  try {
    if (fs.existsSync(_0x500307)) {
      const _0x20e12f = fs.readFileSync(_0x500307, "utf8");
      Object.assign(_0x5a77d4, JSON.parse(_0x20e12f));
    }
  } catch (_0xc6fcf1) {}
  cache.set(_0x17a945, _0x5a77d4);
  return _0x5a77d4;
}
function saveConfig(_0x2e36fe, _0x3d4d06) {
  try {
    fs.mkdirSync(_0x2e36fe, {
      recursive: true
    });
    fs.writeFileSync(getConfigPath(_0x2e36fe), JSON.stringify(_0x3d4d06, null, 2));
    cache.set(_0x2e36fe, _0x3d4d06);
  } catch (_0x374f20) {}
}
function getConfig() {
  const _0x4a6039 = getBaseDir();
  return loadConfig(_0x4a6039);
}
function getValue(_0x347522) {
  const _0x55caa0 = getConfig();
  if (_0x55caa0[_0x347522] !== undefined) {
    return _0x55caa0[_0x347522];
  } else {
    return defaults[_0x347522];
  }
}
function setValue(_0x331102, _0x56e315) {
  const _0x411293 = getBaseDir();
  const _0x54960c = loadConfig(_0x411293);
  _0x54960c[_0x331102] = _0x56e315;
  saveConfig(_0x411293, _0x54960c);
}
module.exports = {
  getConfig: getConfig,
  getValue: getValue,
  setValue: setValue
};