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
function commandExists(_0x2cef08) {
  return fs.existsSync(path.join(COMMANDS_DIR, _0x2cef08 + ".js"));
}
module.exports = async _0x330aaa => {
  const {
    reply: _0x42c1d4,
    isSudo: _0x475cfa,
    args: _0x471a3e,
    prefix: _0x13e439
  } = _0x330aaa;
  if (!_0x475cfa) {
    return _0x42c1d4("❌ Only owner/sudo can use this command!");
  }
  const _0x48d1e0 = _0x471a3e[0]?.toLowerCase();
  const _0x2263d0 = _0x471a3e[1];
  const _0x53d789 = _0x471a3e[2];
  if (!_0x48d1e0 || !["set", "del", "list", "clear"].includes(_0x48d1e0)) {
    return _0x42c1d4("🔤 *Phrase Commands*\n\n" + ("Usage: " + _0x13e439 + "phrasecommand <action>\n\n") + "• `set <phrase> <command>` — map a word to a command\n• `del <phrase>` — remove mapping\n• `list` — show all phrases\n• `clear` — wipe all\n\n_Phrases: only A‑Z / a‑z, 1‑10 characters. No numbers or symbols._");
  }
  if (_0x48d1e0 === "list") {
    const _0x313676 = listPhrases();
    if (!_0x313676.length) {
      return _0x42c1d4("📋 No phrase commands registered.");
    }
    const _0x5b9e1b = _0x313676.map(_0x16f03e => "• *" + _0x16f03e.original + "* → " + _0x16f03e.command).join("\n");
    return _0x42c1d4("📋 *Registered Phrases:*\n\n" + _0x5b9e1b);
  }
  if (_0x48d1e0 === "clear") {
    clearPhrases();
    return _0x42c1d4("✅ All phrase commands cleared.");
  }
  if (_0x48d1e0 === "set") {
    const _0x526bd4 = _0x2263d0;
    const _0x1008f3 = _0x53d789;
    if (!_0x526bd4 || !_0x1008f3) {
      return _0x42c1d4("❌ Usage: " + _0x13e439 + "phrasecommand set <phrase> <command>");
    }
    if (!isValidPhrase(_0x526bd4)) {
      return _0x42c1d4("❌ Phrase must be 1‑10 letters (A‑Z, a‑z) only. No numbers, symbols, or fancy fonts.");
    }
    if (commandExists(_0x526bd4.toLowerCase())) {
      return _0x42c1d4("❌ Cannot override an existing command `" + _0x526bd4 + "`. Choose a different phrase.");
    }
    const _0x26876a = config.prefix || ".";
    if (_0x526bd4.toLowerCase() === _0x26876a.toLowerCase()) {
      return _0x42c1d4("❌ Collision! Phrase matches the current prefix `" + _0x26876a + "`.");
    }
    const _0x27e147 = _0x1008f3.toLowerCase();
    if (!commandExists(_0x27e147)) {
      return _0x42c1d4("❌ Command *" + _0x27e147 + "* does not exist.");
    }
    if (FORBIDDEN.includes(_0x27e147)) {
      return _0x42c1d4("❌ Cannot map to setter commands.");
    }
    const _0x57f8df = addPhrase(_0x526bd4, _0x27e147);
    if (_0x57f8df.error) {
      return _0x42c1d4("❌ " + _0x57f8df.error);
    }
    return _0x42c1d4("✅ *" + _0x57f8df.original + "* now works as → *" + _0x57f8df.command + "*");
  }
  if (_0x48d1e0 === "del") {
    const _0x52461d = _0x2263d0;
    if (!_0x52461d) {
      return _0x42c1d4("❌ Usage: " + _0x13e439 + "phrasecommand del <phrase>");
    }
    const _0x37f881 = delPhrase(_0x52461d);
    if (!_0x37f881) {
      return _0x42c1d4("❌ Phrase not found.");
    }
    return _0x42c1d4("✅ Phrase removed.");
  }
};