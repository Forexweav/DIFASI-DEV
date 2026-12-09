const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x5b8066 = get();
  return _0x5b8066.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x17662a => {
  const {
    reply: _0x990511,
    args: _0x1aa2c,
    isOwner: _0x541fdd,
    isSudo: _0x1c2fda
  } = _0x17662a;
  if (!_0x541fdd && !_0x1c2fda) {
    return _0x990511("❌ Only owner and sudo can use this command!");
  }
  const _0xf198aa = _0x1aa2c.join(" ").trim();
  if (!_0xf198aa) {
    return _0x990511("❌ Please provide a name.\nExample: .setownername DIFASI");
  }
  if (_0xf198aa.length > 24) {
    return _0x990511("❌ Name is too long!\nMaximum 24 characters allowed.");
  }
  const _0x78d747 = path.join(getBaseDir(), "data");
  const _0x4f8908 = path.join(_0x78d747, "config.json");
  try {
    fs.mkdirSync(_0x78d747, {
      recursive: true
    });
  } catch (_0x1f64c2) {}
  let _0x562909 = {};
  try {
    _0x562909 = JSON.parse(fs.readFileSync(_0x4f8908, "utf8"));
  } catch (_0x5f14d8) {}
  _0x562909.MyName = _0xf198aa;
  fs.writeFileSync(_0x4f8908, JSON.stringify(_0x562909, null, 2));
  return _0x990511("✅ Owner name successfully set to:\n" + _0xf198aa);
};