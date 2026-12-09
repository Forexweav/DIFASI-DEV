const config = require("../config");
module.exports = async _0x18863b => {
  const {
    reply: _0x2ea660,
    isSudo: _0x3e1211
  } = _0x18863b;
  if (!_0x3e1211) {
    return _0x2ea660("❌ Only sudo/owner can use this command!");
  }
  config.mode = "public";
  await _0x2ea660(" ✅ Bot will now respond to *everyone*\n");
};