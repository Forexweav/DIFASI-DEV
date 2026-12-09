'use strict';

const fs = require("fs");
const path = require("path");
const STICKER_DIR = path.join(__dirname, "..", "assets", "stickers");
const DELAY_MS = 800;
module.exports = async _0x5d3720 => {
  const {
    sock: _0x3714a1,
    jid: _0x4df3b6,
    msg: _0x41c7c1,
    reply: _0x1c1c2a,
    react: _0x1f57f0,
    args = []
  } = _0x5d3720;
  let _0x4aeab4;
  try {
    _0x4aeab4 = fs.readdirSync(STICKER_DIR).filter(_0x475b51 => _0x475b51.toLowerCase().endsWith(".webp")).sort();
  } catch (_0x338be5) {
    return _0x1c1c2a("❌ Cannot read assets/stickers/\n" + _0x338be5.message);
  }
  if (_0x4aeab4.length === 0) {
    return _0x1c1c2a("❌ No .webp stickers found in assets/stickers/");
  }
  const _0x4a4440 = parseInt(args[0], 10);
  const _0x2337c2 = Number.isFinite(_0x4a4440) && _0x4a4440 > 0 ? Math.min(_0x4a4440, _0x4aeab4.length) : _0x4aeab4.length;
  const _0x23e27e = _0x4aeab4.slice(0, _0x2337c2);
  console.log("[STKALL] Sending " + _0x23e27e.length + "/" + _0x4aeab4.length + " stickers to " + _0x4df3b6);
  await _0x1f57f0("⏳");
  let _0xf99cae = 0;
  let _0x298e1d = 0;
  const _0x162c84 = [];
  for (let _0x5e2198 = 0; _0x5e2198 < _0x23e27e.length; _0x5e2198++) {
    const _0x25c1db = _0x23e27e[_0x5e2198];
    try {
      const _0x4fd2c4 = path.join(STICKER_DIR, _0x25c1db);
      const _0xaf317 = fs.readFileSync(_0x4fd2c4);
      if (!_0xaf317 || _0xaf317.length === 0) {
        _0x298e1d++;
        _0x162c84.push(_0x25c1db);
        continue;
      }
      await _0x3714a1.sendMessage(_0x4df3b6, {
        sticker: _0xaf317
      }, {
        quoted: _0x41c7c1
      });
      _0xf99cae++;
    } catch (_0x5b220e) {
      console.error("[STKALL] " + _0x25c1db + ":", _0x5b220e.message);
      _0x298e1d++;
      _0x162c84.push(_0x25c1db);
    }
    if (_0x5e2198 < _0x23e27e.length - 1) {
      await new Promise(_0x300ecf => setTimeout(_0x300ecf, DELAY_MS));
    }
  }
  await _0x1f57f0(_0xf99cae > 0 ? "✅" : "❌");
  let _0x1cd599 = "✅ Sent *" + _0xf99cae + "* sticker" + (_0xf99cae === 1 ? "" : "s");
  if (_0x298e1d > 0) {
    _0x1cd599 += "\n⚠️ Failed: *" + _0x298e1d + "*";
  }
  if (_0x23e27e.length < _0x4aeab4.length) {
    _0x1cd599 += "\n_(" + _0x4aeab4.length + " total available)_";
  }
  return _0x1c1c2a(_0x1cd599);
};