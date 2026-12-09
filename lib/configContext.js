const {
  AsyncLocalStorage
} = require("async_hooks");
const configContext = new AsyncLocalStorage();
function get() {
  const _0x1dc77a = configContext.getStore();
  if (!_0x1dc77a) {
    return {};
  }
  return _0x1dc77a;
}
function run(_0x3cb09d, _0x328d7b) {
  return configContext.run(_0x3cb09d, _0x328d7b);
}
module.exports = {
  get: get,
  run: run
};