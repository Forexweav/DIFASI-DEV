const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x4bb189 => {
  const {
    reply: _0x54a4a2,
    isSudo: _0x37b796
  } = _0x4bb189;
  if (!_0x37b796) {
    return _0x54a4a2("❌ Owner/Sudo only!");
  }
  const _0x4309a1 = config.groupeventsmsg || {
    ...defaults.groupeventsmsg
  };
  _0x4309a1.promote = defaults.groupeventsmsg.promote;
  config.groupeventsmsg = _0x4309a1;
  return _0x54a4a2("✅ Promote message reset to default.");
};