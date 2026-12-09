const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x27d5d9 => {
  const {
    reply: _0x5f25bd,
    isSudo: _0x5bd8ef
  } = _0x27d5d9;
  if (!_0x5bd8ef) {
    return _0x5f25bd("❌ Owner/Sudo only!");
  }
  const _0x317bff = config.groupeventsmsg || {
    ...defaults.groupeventsmsg
  };
  _0x317bff.demote = defaults.groupeventsmsg.demote;
  config.groupeventsmsg = _0x317bff;
  return _0x5f25bd("✅ Demote message reset to default.");
};