const fs = require("fs");
const path = require("path");
const QUOTES_FILE = path.join(__dirname, "..", "data", "quotes.json");
module.exports = async _0x418457 => {
  const {
    reply: _0x4fa71e
  } = _0x418457;
  let _0x25a7d1 = [];
  try {
    if (fs.existsSync(QUOTES_FILE)) {
      const _0x333211 = JSON.parse(fs.readFileSync(QUOTES_FILE, "utf8"));
      if (Array.isArray(_0x333211)) {
        _0x25a7d1 = _0x333211;
      }
    }
  } catch (_0x1d181a) {}
  if (!_0x25a7d1.length) {
    return _0x4fa71e("❌ No quotes found!");
  }
  const _0x29b0e5 = Math.floor(Math.random() * _0x25a7d1.length);
  const {
    quote: _0x4ad15a,
    author: _0x2541d7
  } = _0x25a7d1[_0x29b0e5];
  await _0x4fa71e("💬 *Quote*\n\n_\"" + _0x4ad15a + "\"_\n\n— *" + _0x2541d7 + "*");
};