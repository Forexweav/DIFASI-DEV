const ephoto = require("../lib/ephotoFactory");
module.exports = async _0xe6a0db => {
  const {
    args: _0xfdfd15,
    reply: _0x545f59
  } = _0xe6a0db;
  const _0x183e08 = _0xfdfd15.join(" ").trim();
  if (!_0x183e08) {
    return _0x545f59("❌ Please provide text!\n\nExample: .papercutstyle DIFASI BOT");
  }
  if (_0x183e08.length > 60) {
    return _0x545f59("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0xe6a0db, "papercutstyle", _0x183e08);
};