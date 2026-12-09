const {
  triggerReload
} = require("../functions/watcher");
const fs = require("fs");
const path = require("path");
module.exports = async _0x3ff07e => {
  const {
    reply: _0x4d012b,
    isOwner: _0x32f286,
    isMaster: _0x5a2337
  } = _0x3ff07e;
  if (!_0x32f286) {
    return _0x4d012b("❌ Owner only!");
  }
  if (!_0x5a2337) {
    return _0x4d012b("❌ This command only works on the Master bot.");
  }
  const _0x321099 = fs.existsSync(path.join(__dirname, "..", "developer.js"));
  if (!_0x321099) {
    return _0x4d012b("❌ Reload is only available in development mode.");
  }
  await _0x4d012b("🔄 *Hot Reloading...*\n_Bot will be back online in 1 second._");
  setTimeout(() => {
    triggerReload();
  }, 1000);
};