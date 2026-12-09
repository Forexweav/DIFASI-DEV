const ephoto = require("../lib/ephotoFactory");
module.exports = async _0x4ec4db => {
  const {
    args: _0x4e7334,
    reply: _0x5df82d
  } = _0x4ec4db;
  const _0x5b2a1a = _0x4e7334.join(" ").trim();
  if (!_0x5b2a1a) {
    return _0x5df82d("❌ Please provide text!\n\nExample: .effectclouds DIFASI BOT");
  }
  if (_0x5b2a1a.length > 60) {
    return _0x5df82d("❌ Text too long! Maximum 60 characters.");
  }
  await ephoto(_0x4ec4db, "effectclouds", _0x5b2a1a);
};