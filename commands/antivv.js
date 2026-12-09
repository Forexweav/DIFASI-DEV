const config = require("../config");
const defaults = require("../defaults");
const fs = require("fs");
const path = require("path");
const VALID = ["off", "chat", "private"];
module.exports = async _0x4fe66b => {
  const {
    reply: _0xab5be7,
    args: _0x6702aa,
    isSudo: _0x391868
  } = _0x4fe66b;
  if (!_0x391868) {
    return _0xab5be7("❌ Owner/sudo only!");
  }
  const _0x5b38fb = _0x6702aa[0]?.toLowerCase();
  if (!_0x5b38fb || !VALID.includes(_0x5b38fb)) {
    const _0x20c2f7 = config.antiViewOnce ?? defaults.antiViewOnce ?? "off";
    return _0xab5be7("👁️ *ANTI VIEW-ONCE*\n📍 *Current:* " + _0x20c2f7 + "\n*Usage:* .antivv <mode>\n• off     — disabled\n• chat    — reveal in same chat\n• private — send to owner DM only\n");
  }
  config.antiViewOnce = _0x5b38fb;
  try {
    const _0x27852b = path.join(__dirname, "..", "data", "config.json");
    const _0x33175a = JSON.parse(fs.readFileSync(_0x27852b, "utf8"));
    _0x33175a.antiViewOnce = _0x5b38fb;
    fs.writeFileSync(_0x27852b, JSON.stringify(_0x33175a, null, 2), "utf8");
  } catch (_0x20b208) {
    console.error("[ANTIVV] Failed to persist:", _0x20b208.message);
  }
  const _0x34ff2e = _0x5b38fb === "off" ? "❌" : _0x5b38fb === "chat" ? "💬" : "🔒";
  await _0xab5be7("👁️ *ANTI VIEW-ONCE*\n📍 *Current:* " + (_0x5b38fb === "off" ? "❌ *OFF* — View-once protection disabled\n" : _0x34ff2e + " *" + _0x5b38fb.toUpperCase() + "* — " + (_0x5b38fb === "chat" ? "Revealing in same chat\n" : "Sending to owner DM\n")) + "");
};