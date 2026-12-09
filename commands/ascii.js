'use strict';

const figlet = require("figlet");
module.exports = async _0x193c5d => {
  const {
    args: _0x1aaac0,
    reply: _0x188a42,
    react: _0x310200,
    prefix: _0x2ea32f,
    command: _0x4999f1
  } = _0x193c5d;
  const _0x1bbf40 = _0x2ea32f === "none" || _0x2ea32f === "" || _0x2ea32f == null ? "" : _0x2ea32f;
  const _0xf71581 = "" + _0x1bbf40 + _0x4999f1;
  if (_0x1aaac0.length === 0) {
    return _0x188a42("🔤 *ASCII Generator*\n\nUsage: `" + _0xf71581 + " <text>`\nExample: `" + _0xf71581 + " DIFASI`");
  }
  let _0x49d645 = "Standard";
  let _0x32a625 = _0x1aaac0.join(" ");
  if (_0x1aaac0.length > 1) {
    const _0x1f7891 = _0x1aaac0[0].toLowerCase();
    if (figlet.fontsSync().includes(_0x1f7891)) {
      _0x49d645 = _0x1f7891;
      _0x32a625 = _0x1aaac0.slice(1).join(" ");
    }
  }
  await _0x310200("⌨️");
  figlet.text(_0x32a625, {
    font: _0x49d645
  }, (_0x497caa, _0x184005) => {
    if (_0x497caa || !_0x184005) {
      return _0x188a42("❌ Failed to generate ASCII art. Text might be too long.");
    }
    _0x188a42("```\n" + _0x184005 + "\n```");
  });
};