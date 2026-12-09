const fs = require("fs");
const path = require("path");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x1c81f2 = get();
  return _0x1c81f2.baseDir || path.join(__dirname, "..");
}
const clearDir = (_0x43ffe8, _0x18a656 = null) => {
  try {
    if (!fs.existsSync(_0x43ffe8)) {
      return 0;
    }
    const _0x43c105 = fs.readdirSync(_0x43ffe8);
    let _0x4141d5 = 0;
    for (const _0x2e58cc of _0x43c105) {
      if (_0x18a656 && _0x2e58cc === _0x18a656) {
        continue;
      }
      try {
        const _0x2d8fbd = path.join(_0x43ffe8, _0x2e58cc);
        const _0x4a0730 = fs.statSync(_0x2d8fbd);
        if (_0x4a0730.isDirectory()) {
          fs.rmSync(_0x2d8fbd, {
            recursive: true,
            force: true
          });
        } else {
          fs.unlinkSync(_0x2d8fbd);
        }
        _0x4141d5++;
      } catch (_0x2b620a) {}
    }
    return _0x4141d5;
  } catch {
    return 0;
  }
};
module.exports = async _0x32a961 => {
  const {
    reply: _0x315acc,
    isSudo: _0x4da4fc
  } = _0x32a961;
  if (!_0x4da4fc) {
    return _0x315acc("❌ Only sudo/owner can use this command!");
  }
  await _0x315acc("⏳ *Clearing temp files...*");
  const _0x185c1c = getBaseDir();
  const _0x23837d = path.join(_0x185c1c, "src");
  const _0x43a2aa = _0x185c1c;
  const _0x1d2aaf = clearDir(path.join(_0x23837d, "session_media"));
  const _0x26f288 = clearDir(path.join(_0x23837d, "session_msgs"));
  const _0x2eafb8 = clearDir(path.join(_0x23837d, "session_statuses"));
  const _0x567018 = clearDir(path.join(_0x23837d, "session_vo"));
  const _0x203b26 = clearDir(_0x43a2aa, "creds.json");
  const _0x1fd1b7 = _0x1d2aaf + _0x26f288 + _0x2eafb8 + _0x567018 + _0x203b26;
  await _0x315acc("🧹 *CLEAR TEMP*\n✅ *Cleanup Complete!*\n💾 *Media files:* " + _0x1d2aaf + " deleted\n💬 *Message cache:* 📸 *Status cache:* 👁️ *View-once cache:* 🔑 *Session files:* ─────────────────────\n🗑️ *Total:* " + _0x26f288 + " deleted\n💬 *Message cache:* 📸 *Status cache:* 👁️ *View-once cache:* 🔑 *Session files:* ─────────────────────\n🗑️ *Total:* " + _0x2eafb8 + " deleted\n💬 *Message cache:* 📸 *Status cache:* 👁️ *View-once cache:* 🔑 *Session files:* ─────────────────────\n🗑️ *Total:* " + _0x567018 + " deleted\n💬 *Message cache:* 📸 *Status cache:* 👁️ *View-once cache:* 🔑 *Session files:* ─────────────────────\n🗑️ *Total:* " + _0x203b26 + " deleted\n💬 *Message cache:* 📸 *Status cache:* 👁️ *View-once cache:* 🔑 *Session files:* ─────────────────────\n🗑️ *Total:* " + _0x1fd1b7 + " files\n_creds.json preserved ✅_\n");
};