const {
  getValue,
  setValue
} = require("./lib/configStore");
module.exports = new Proxy({}, {
  get(_0x57719a, _0x2905b4) {
    return getValue(_0x2905b4);
  },
  set(_0x4a81e7, _0x345ac8, _0x5eae2a) {
    setValue(_0x345ac8, _0x5eae2a);
    return true;
  }
});