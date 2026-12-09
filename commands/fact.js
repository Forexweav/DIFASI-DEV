const fs = require("fs");
const path = require("path");
module.exports = async _0x1057ad => {
  const {
    reply: _0x49e5ca
  } = _0x1057ad;
  try {
    const _0x1812b3 = path.join(__dirname, "..", "data", "facts.json");
    if (!fs.existsSync(_0x1812b3)) {
      return _0x49e5ca("❌  Error Facts not found.");
    }
    const _0xc67b6f = fs.readFileSync(_0x1812b3, "utf8");
    const _0x5687c3 = JSON.parse(_0xc67b6f);
    if (!Array.isArray(_0x5687c3) || _0x5687c3.length === 0) {
      return _0x49e5ca("❌ No facts found in the database.");
    }
    const _0x4c47bd = Math.floor(Math.random() * _0x5687c3.length);
    const _0x3a7e5e = _0x5687c3[_0x4c47bd].fact;
    if (!_0x3a7e5e) {
      throw new Error("Invalid JSON format inside facts.json");
    }
    await _0x49e5ca("🧠 *Random Fact*\n\n" + _0x3a7e5e);
  } catch (_0x382150) {
    console.error("[FACT_CMD]", _0x382150.message);
    return _0x49e5ca("❌ Failed to read facts. Ensure the JSON format is correct.");
  }
};