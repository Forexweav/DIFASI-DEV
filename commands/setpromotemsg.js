const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x49fcd9 => {
  const {
    reply: _0x4e68e8,
    args: _0x50cf49,
    isSudo: _0x3b55b4,
    prefix: _0x4ddffe,
    command: _0x1b7ce1
  } = _0x49fcd9;
  if (!_0x3b55b4) {
    return _0x4e68e8("❌ Owner/Sudo only!");
  }
  const _0x1c515e = _0x4ddffe === "none" || _0x4ddffe === "" ? "" : _0x4ddffe;
  const _0x3a9f34 = "" + _0x1c515e + _0x1b7ce1;
  const _0x508dc2 = _0x50cf49.join(" ");
  if (!_0x508dc2) {
    return _0x4e68e8("⚙️ *SET PROMOTE MESSAGE*\n\n" + ("Usage: `" + _0x3a9f34 + " <text>`\n\n") + "📝 *Placeholders:*\n`{target}` `{promoter}` `{group}`");
  }
  const _0x8d16d2 = config.groupeventsmsg || {
    ...defaults.groupeventsmsg
  };
  _0x8d16d2.promote = _0x508dc2;
  config.groupeventsmsg = _0x8d16d2;
  return _0x4e68e8("✅ *PROMOTE MESSAGE UPDATED*\n\n" + ("📝 *Preview:*\n_" + _0x508dc2 + "_"));
};