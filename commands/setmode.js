const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
module.exports = async _0x5d3a39 => {
  const {
    reply: _0x3c54f0,
    args: _0x4d425f,
    isMaster: _0x577784,
    isOwner: _0x2ab2de
  } = _0x5d3a39;
  if (!_0x577784) {
    return _0x3c54f0("❌ This command only works on the master bot.");
  }
  if (!_0x2ab2de) {
    return _0x3c54f0("❌ Only the master owner can change mode.");
  }
  const _0x25c667 = (_0x4d425f[0] || "").toLowerCase();
  if (!["self", "open"].includes(_0x25c667)) {
    return _0x3c54f0("❌ Usage: .setmode <self|open>\n\n• `self` — only master owner can add bots (default)\n• `open` — anyone can add themselves");
  }
  const _0x84f0ec = _0x5d3a39.manager;
  if (!_0x84f0ec || typeof _0x84f0ec.setMode !== "function") {
    return _0x3c54f0("❌ BotManager is not available.");
  }
  _0x84f0ec.setMode(_0x25c667);
  return _0x3c54f0("✅ Multi-session mode set to *" + _0x25c667.toUpperCase() + "*");
};