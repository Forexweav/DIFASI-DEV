const fs = require("fs");
const path = require("path");
const {
  jidToNum
} = require("../lib/utils");
module.exports = async _0x5d626a => {
  const {
    reply: _0xb6e9d1,
    mentions: _0x4cc30f,
    quoted: _0x22e189,
    sender: _0x2d3caa
  } = _0x5d626a;
  let _0xc39715 = _0x4cc30f?.[0] || null;
  if (!_0xc39715 && _0x22e189?.sender) {
    _0xc39715 = _0x22e189.sender;
  }
  if (!_0xc39715) {
    return _0xb6e9d1("❌ Please mention or reply to someone to roast!\n_Example: .roast @user_");
  }
  try {
    const _0x368615 = path.join(__dirname, "..", "data", "roasts.json");
    if (!fs.existsSync(_0x368615)) {
      return _0xb6e9d1("❌ `data/roasts.json` not found.");
    }
    const _0x52e62a = fs.readFileSync(_0x368615, "utf8");
    const _0x342228 = JSON.parse(_0x52e62a);
    if (!Array.isArray(_0x342228) || _0x342228.length === 0) {
      return _0xb6e9d1("❌ No roasts found in the database.");
    }
    const _0x4fd8ac = Math.floor(Math.random() * _0x342228.length);
    const _0x38c874 = _0x342228[_0x4fd8ac];
    if (!_0x38c874) {
      throw new Error("Invalid JSON structure");
    }
    const _0x268baa = jidToNum(_0xc39715);
    const _0x4d4778 = jidToNum(_0x2d3caa);
    await _0xb6e9d1({
      text: "🔥 *ROAST*\n\n@" + _0x4d4778 + " roasts @" + _0x268baa + ":\n\n_" + _0x38c874 + "_",
      mentions: [_0xc39715, _0x2d3caa]
    });
  } catch (_0x540662) {
    console.error("[ROAST_CMD]", _0x540662.message);
    return _0xb6e9d1("❌ Failed to read roasts. Ensure the JSON format is valid.");
  }
};