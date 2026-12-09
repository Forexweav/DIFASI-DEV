const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x565922 => {
  const {
    args: _0x3069f3,
    reply: _0xa9bec
  } = _0x565922;
  const _0x23680f = _0x3069f3.join(" ").trim();
  if (!_0x23680f) {
    return _0xa9bec("❌ Please provide text!\n\nExample: .writetext DIFASI BOT");
  }
  if (_0x23680f.length > 60) {
    return _0xa9bec("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x565922, "writetext", _0x23680f);
};