const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x51603a => {
  const {
    reply: _0x396efc,
    args: _0x4f3ed9,
    isSudo: _0x42b727,
    prefix: _0xf715f6,
    command: _0x205699
  } = _0x51603a;
  if (!_0x42b727) {
    return _0x396efc("❌ Owner/Sudo only!");
  }
  const _0xa3473d = _0xf715f6 === "none" || _0xf715f6 === "" ? "" : _0xf715f6;
  const _0x1cfcdb = "" + _0xa3473d + _0x205699;
  const _0x1a5593 = _0x4f3ed9.join(" ");
  if (!_0x1a5593) {
    return _0x396efc("⚙️ *SET DEMOTE MESSAGE*\n\n" + ("Usage: `" + _0x1cfcdb + " <text>`\n\n") + "📝 *Placeholders:*\n`{target}` `{demoter}` `{group}`");
  }
  const _0x472d26 = config.groupeventsmsg || {
    ...defaults.groupeventsmsg
  };
  _0x472d26.demote = _0x1a5593;
  config.groupeventsmsg = _0x472d26;
  return _0x396efc("✅ *DEMOTE MESSAGE UPDATED*\n\n" + ("📝 *Preview:*\n_" + _0x1a5593 + "_"));
};