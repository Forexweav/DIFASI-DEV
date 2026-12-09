const {
  randInt
} = require("../lib/utils");
module.exports = async _0x1cb5e2 => {
  const {
    reply: _0x421677,
    args: _0x374e72
  } = _0x1cb5e2;
  if (!_0x374e72.length) {
    return _0x421677("❌ What should I rate?\n_Example: .rate pizza_");
  }
  const _0x3fe6d2 = _0x374e72.join(" ");
  const _0x5072bc = randInt(1, 10);
  let _0x51a292 = "";
  let _0x152401 = "";
  if (_0x5072bc === 10) {
    _0x51a292 = "🏆";
    _0x152401 = "Absolutely legendary!";
  } else if (_0x5072bc >= 8) {
    _0x51a292 = "🔥";
    _0x152401 = "Really impressive!";
  } else if (_0x5072bc >= 6) {
    _0x51a292 = "😊";
    _0x152401 = "Pretty good actually!";
  } else if (_0x5072bc >= 4) {
    _0x51a292 = "😐";
    _0x152401 = "Could be better...";
  } else if (_0x5072bc >= 2) {
    _0x51a292 = "😬";
    _0x152401 = "Not great honestly.";
  } else {
    _0x51a292 = "💀";
    _0x152401 = "Absolutely terrible!";
  }
  const _0x26e010 = "█".repeat(_0x5072bc) + "░".repeat(10 - _0x5072bc);
  await _0x421677("┃ 📝 *Thing:* " + _0x3fe6d2 + "\n┃\n┃ " + _0x51a292 + " *Score:* " + _0x5072bc + "/10\n┃ [" + _0x26e010 + "]\n┃\n┃ 💬 _" + _0x152401 + "_\n╰───────────────━⊷");
};