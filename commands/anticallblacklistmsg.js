const {
  setBlacklistMessage,
  getBlacklistMessage,
  saveAntiCallConfig
} = require("../lib/anticallhelper");
module.exports = async _0xb57ac9 => {
  const {
    reply: _0x91f351,
    args: _0x3965cd,
    isSudo: _0x337247
  } = _0xb57ac9;
  if (!_0x337247) {
    return _0x91f351("❌ *ACCESS DENIED*");
  }
  const _0x20c65e = (_0x3965cd[0] || "").toLowerCase();
  if (!_0x3965cd.length) {
    return _0x91f351("⚫ *BLACKLIST MESSAGE*\n" + ("Current:\n" + getBlacklistMessage() + "\n\n") + "Set with *.anticall blacklistmsg <text>*\nReset with *.anticall blacklistmsg reset*\nVariables: {caller}, {me}, {calltype}, {time}");
  }
  if (_0x20c65e === "reset" || _0x20c65e === "clear" || _0x20c65e === "default") {
    saveAntiCallConfig({
      blacklistMessage: ""
    });
    return _0x91f351("✅ Blacklist message reset — will fall back to the main anti-call message.");
  }
  const _0x3a9bf9 = _0x3965cd.join(" ").trim();
  if (!_0x3a9bf9) {
    return _0x91f351("❌ Please provide a message.");
  }
  if (_0x3a9bf9.length > 500) {
    return _0x91f351("❌ Message too long (max 500 chars).");
  }
  const _0x24b362 = setBlacklistMessage(_0x3a9bf9);
  return _0x91f351(_0x24b362 ? "✅ Blacklist message set.\n\n_Preview:_\n" + _0x3a9bf9 : "❌ Failed to save.");
};