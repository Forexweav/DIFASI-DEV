const {
  exec
} = require("child_process");
const fs = require("fs");
const path = require("path");
module.exports = async _0x4fb0ea => {
  const {
    reply: _0x1557a8,
    isOwner: _0x2da9fc,
    isMaster: _0x177219,
    prefix: _0x557288,
    command: _0x30333f
  } = _0x4fb0ea;
  const _0x4dd0a0 = _0x557288 === "none" || _0x557288 === "" ? "" : _0x557288;
  if (!_0x2da9fc) {
    return _0x1557a8("❌ Owner only!");
  }
  if (!_0x177219) {
    return _0x1557a8("❌ This command only works on the Master bot.");
  }
  const _0x3c3a75 = path.join(__dirname, "..", "developer.js");
  if (!fs.existsSync(_0x3c3a75)) {
    return _0x1557a8("❌ `developer.js` not found. You are likely running the production build.");
  }
  await _0x1557a8("🚀 *Starting Push Process...*\n_This may take a minute to obfuscate and upload._");
  exec("node developer.js push", {
    cwd: path.join(__dirname, ".."),
    timeout: 300000
  }, async (_0x5d6b5a, _0x1ec75e, _0xbdff5f) => {
    const _0x5e426a = (_0x1ec75e || "") + (_0xbdff5f || "");
    if (_0x5d6b5a && _0x5d6b5a.killed) {
      return _0x1557a8("❌ Push timed out after 5 minutes.");
    }
    const _0x2bbc69 = _0x5e426a.replace(/\x1B\[\d+m/g, "");
    if (_0x5d6b5a) {
      const _0x26dbc9 = _0x2bbc69.split("\n").filter(_0x452df1 => _0x452df1.includes("❌") || _0x452df1.includes("Error") || _0x452df1.includes("failed"));
      return _0x1557a8("❌ *Push Failed*\n\n" + (_0x26dbc9.length ? _0x26dbc9.join("\n") : _0x5d6b5a.message));
    }
    const _0xc40b56 = _0x2bbc69.split("\n").filter(_0x54ff4e => _0x54ff4e.includes("PUSH COMPLETE") || _0x54ff4e.includes("Commit:") || _0x54ff4e.includes("Blob:") || _0x54ff4e.includes("Failures:"));
    if (_0xc40b56.length > 0) {
      await _0x1557a8("✅ *PUSH SUCCESSFUL*\n\n" + _0xc40b56.map(_0x5a1022 => _0x5a1022.replace("[DEV]", "").trim()).join("\n"));
    } else {
      await _0x1557a8("✅ *Push completed successfully.*\n_Check your GitHub repo to verify._");
    }
  });
};