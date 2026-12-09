const configStore = require("./configStore");
const defaults = require("../defaults");
function getScopeConfig() {
  const _0x653653 = configStore.getValue("antidelete");
  const _0x551a76 = configStore.getValue("antideleteCustom");
  return {
    mode: _0x653653 ?? defaults.antidelete ?? "off",
    custom: Array.isArray(_0x551a76) ? _0x551a76 : defaults.antideleteCustom || []
  };
}
function shouldSave(_0x51e18c, _0x5313df) {
  if (!_0x51e18c) {
    return false;
  }
  const {
    mode: _0x469d84,
    custom: _0x33c629
  } = getScopeConfig();
  if (_0x33c629.includes(_0x51e18c)) {
    return true;
  }
  if (_0x469d84 === true || _0x469d84 === "all" || _0x469d84 === "on") {
    return true;
  }
  if (_0x469d84 === false || _0x469d84 === "off") {
    return false;
  }
  if (_0x469d84 === "dms" && !_0x5313df) {
    return true;
  }
  if (_0x469d84 === "groups" && _0x5313df) {
    return true;
  }
  return false;
}
module.exports = {
  shouldSave: shouldSave,
  getScopeConfig: getScopeConfig
};