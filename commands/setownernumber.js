const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x3197bf = get();
  return _0x3197bf.baseDir || path.join(__dirname, "..");
}
module.exports = async _0x16a4e8 => {
  const {
    reply: _0x537c54,
    args: _0x5a12cb,
    isOwner: _0xe85a5c,
    isSudo: _0x12d8f2
  } = _0x16a4e8;
  if (!_0xe85a5c && !_0x12d8f2) {
    return _0x537c54("❌ Only owner and sudo can use this command!");
  }
  let _0x3d1787 = _0x5a12cb.join(" ").trim();
  if (!_0x3d1787) {
    return _0x537c54("❌ Please provide a number.\nExample: .setownernumber +256746223422");
  }
  let _0x24f413 = _0x3d1787.replace(/[^0-9+]/g, "");
  if (!_0x24f413) {
    return _0x537c54("❌ Invalid number!\nOnly digits and + allowed, maximum 20 characters.");
  }
  if (!_0x24f413.startsWith("+")) {
    _0x24f413 = "+" + _0x24f413;
  }
  if (_0x24f413.length > 21 || !/^\+\d{1,20}$/.test(_0x24f413)) {
    return _0x537c54("❌ Invalid number!\nOnly digits and + allowed, maximum 20 characters.");
  }
  const _0x3b2697 = path.join(getBaseDir(), "data");
  const _0x41a3a4 = path.join(_0x3b2697, "config.json");
  try {
    fs.mkdirSync(_0x3b2697, {
      recursive: true
    });
  } catch (_0x402a96) {}
  let _0x10f124 = {};
  try {
    _0x10f124 = JSON.parse(fs.readFileSync(_0x41a3a4, "utf8"));
  } catch (_0x32f570) {}
  _0x10f124.MyNum = _0x24f413;
  fs.writeFileSync(_0x41a3a4, JSON.stringify(_0x10f124, null, 2));
  return _0x537c54("✅ Owner number successfully set to:\n" + _0x24f413);
};