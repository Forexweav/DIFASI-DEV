const fs = require("fs");
const path = require("path");
const config = require("../config");
const {
  isValidPhrase,
  addPhrase,
  delPhrase,
  listPhrases,
  clearPhrases,
  FORBIDDEN
} = require("../lib/phraseCmd");
const COMMANDS_DIR = path.join(__dirname, "..", "commands");
function commandExists(_0xc0ddad) {
  return fs.existsSync(path.join(COMMANDS_DIR, _0xc0ddad + ".js"));
}
module.exports = async _0x20ea88 => {
  const {
    reply: _0x4b320f,
    isSudo: _0x232082,
    args: _0x5de91a,
    prefix: _0x5f4155
  } = _0x20ea88;
  if (!_0x232082) {
    return _0x4b320f("❌ Only owner/sudo can use this command!");
  }
  const _0x2e51f0 = _0x5de91a[0]?.toLowerCase();
  const _0xf907c8 = _0x5de91a[1];
  const _0x20786d = _0x5de91a[2];
  if (!_0x2e51f0 || !["set", "del", "list", "clear"].includes(_0x2e51f0)) {
    return _0x4b320f("🔤 *Phrase Commands*\n\n" + ("Usage: " + _0x5f4155 + "pcommand <action>\n\n") + "• `set <phrase> <command>` — map a word to a command\n• `del <phrase>` — remove mapping\n• `list` — show all phrases\n• `clear` — wipe all\n\n_Phrases: only A‑Z / a‑z, 1‑10 characters. No numbers or symbols._");
  }
  if (_0x2e51f0 === "list") {
    const _0xb17104 = listPhrases();
    if (!_0xb17104.length) {
      return _0x4b320f("📋 No phrase commands registered.");
    }
    const _0x42d9df = _0xb17104.map(_0x5d40fb => "• *" + _0x5d40fb.original + "* → " + _0x5d40fb.command).join("\n");
    return _0x4b320f("📋 *Registered Phrases:*\n\n" + _0x42d9df);
  }
  if (_0x2e51f0 === "clear") {
    clearPhrases();
    return _0x4b320f("✅ All phrase commands cleared.");
  }
  if (_0x2e51f0 === "set") {
    const _0x1dccf6 = _0xf907c8;
    const _0x4b327b = _0x20786d;
    if (!_0x1dccf6 || !_0x4b327b) {
      return _0x4b320f("❌ Usage: " + _0x5f4155 + "pcommand set <phrase> <command>");
    }
    if (!isValidPhrase(_0x1dccf6)) {
      return _0x4b320f("❌ Phrase must be 1‑10 letters (A‑Z, a‑z) only. No numbers, symbols, or fancy fonts.");
    }
    if (commandExists(_0x1dccf6.toLowerCase())) {
      return _0x4b320f("❌ Cannot override an existing command `" + _0x1dccf6 + "`. Choose a different phrase.");
    }
    const _0x102234 = config.prefix || ".";
    if (_0x1dccf6.toLowerCase() === _0x102234.toLowerCase()) {
      return _0x4b320f("❌ Collision! Phrase matches the current prefix `" + _0x102234 + "`.");
    }
    const _0x1c4152 = _0x4b327b.toLowerCase();
    if (!commandExists(_0x1c4152)) {
      return _0x4b320f("❌ Command *" + _0x1c4152 + "* does not exist.");
    }
    if (FORBIDDEN.includes(_0x1c4152)) {
      return _0x4b320f("❌ mapping to that command is fobbiden .");
    }
    const _0x1066bb = addPhrase(_0x1dccf6, _0x1c4152);
    if (_0x1066bb.error) {
      return _0x4b320f("❌ " + _0x1066bb.error);
    }
    return _0x4b320f("✅ *" + _0x1066bb.original + "* now works as → *" + _0x1066bb.command + "*");
  }
  if (_0x2e51f0 === "del") {
    const _0x1d78e9 = _0xf907c8;
    if (!_0x1d78e9) {
      return _0x4b320f("❌ Usage: " + _0x5f4155 + "phrasecommand del <phrase>");
    }
    const _0x3e673f = delPhrase(_0x1d78e9);
    if (!_0x3e673f) {
      return _0x4b320f("❌ Phrase not found.");
    }
    return _0x4b320f("✅ Phrase removed.");
  }
};