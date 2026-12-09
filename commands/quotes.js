const fs = require("fs");
const path = require("path");
const {
  randItem
} = require("../lib/utils");
const {
  get
} = require("../lib/configContext");
module.exports = async _0x4cdc76 => {
  const {
    reply: _0x2239a9
  } = _0x4cdc76;
  const _0x27a794 = (() => {
    try {
      return get().baseDir;
    } catch (_0x208f17) {
      return null;
    }
  })();
  const _0x5bc5ea = [_0x27a794 ? path.join(_0x27a794, "data", "quotes.json") : null, path.join(__dirname, "..", "data", "quotes.json")].filter(Boolean);
  let _0x22bd8c = [];
  for (const _0x4ec20a of _0x5bc5ea) {
    try {
      if (fs.existsSync(_0x4ec20a)) {
        const _0x385bd0 = JSON.parse(fs.readFileSync(_0x4ec20a, "utf8"));
        if (Array.isArray(_0x385bd0) && _0x385bd0.length) {
          _0x22bd8c = _0x385bd0;
          break;
        }
      }
    } catch (_0x3e7849) {}
  }
  if (!_0x22bd8c.length) {
    return _0x2239a9("❌ No quotes found!");
  }
  const {
    quote: _0x47d36c,
    author: _0xf813af
  } = randItem(_0x22bd8c);
  await _0x2239a9("💬 *Quote*\n\n_\"" + _0x47d36c + "\"_\n\n— *" + _0xf813af + "*");
};