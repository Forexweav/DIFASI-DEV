const fs = require("fs");
const path = require("path");
const os = require("os");
const {
  get
} = require("../lib/configContext");
function getBaseDir() {
  const _0x2e630d = get();
  return _0x2e630d.baseDir || path.join(__dirname, "..");
}
const SRC_DIR = path.join(getBaseDir(), "src");
const SESSION_DIR = getBaseDir();
const getFolderStats = _0x2eda1f => {
  try {
    if (!fs.existsSync(_0x2eda1f)) {
      return {
        count: 0,
        size: 0
      };
    }
    const _0x3ca68d = fs.readdirSync(_0x2eda1f);
    let _0x3579fa = 0;
    let _0x3a3234 = 0;
    for (const _0x190b53 of _0x3ca68d) {
      try {
        const _0x38e94c = path.join(_0x2eda1f, _0x190b53);
        const _0x329f0a = fs.statSync(_0x38e94c);
        if (_0x329f0a.isFile()) {
          _0x3579fa++;
          _0x3a3234 += _0x329f0a.size;
        }
      } catch (_0x130f7a) {}
    }
    return {
      count: _0x3579fa,
      size: _0x3a3234
    };
  } catch {
    return {
      count: 0,
      size: 0
    };
  }
};
const formatSize = _0xb05989 => {
  if (_0xb05989 === 0) {
    return "0 B";
  }
  if (_0xb05989 < 1024) {
    return _0xb05989 + " B";
  }
  if (_0xb05989 < 1048576) {
    return (_0xb05989 / 1024).toFixed(1) + " KB";
  }
  return (_0xb05989 / 1048576).toFixed(2) + " MB";
};
const progressBar = (_0x5b9672, _0x4c2480, _0x149f25 = 10) => {
  const _0x443b55 = _0x4c2480 > 0 ? Math.min(_0x5b9672 / _0x4c2480, 1) : 0;
  const _0x181b7c = Math.round(_0x443b55 * _0x149f25);
  const _0x131203 = _0x149f25 - _0x181b7c;
  const _0x1c269d = "█".repeat(_0x181b7c) + "░".repeat(_0x131203);
  return "[" + _0x1c269d + "] " + Math.round(_0x443b55 * 100) + "%";
};
module.exports = async _0x40ad57 => {
  const {
    reply: _0x3f58af,
    isSudo: _0x12b060
  } = _0x40ad57;
  if (!_0x12b060) {
    return _0x3f58af("❌ Only sudo/owner can use this command!");
  }
  const _0x39c284 = getBaseDir();
  const _0x4fa171 = path.join(_0x39c284, "src");
  const _0x4bf077 = _0x39c284;
  const _0x1d197f = getFolderStats(path.join(_0x4fa171, "session_media"));
  const _0x392302 = getFolderStats(path.join(_0x4fa171, "session_msgs"));
  const _0x289280 = getFolderStats(path.join(_0x4fa171, "session_statuses"));
  const _0x577ab8 = getFolderStats(path.join(_0x4fa171, "session_vo"));
  const _0x298ba4 = getFolderStats(_0x4bf077);
  const _0x38a7d2 = _0x1d197f.count + _0x392302.count + _0x289280.count + _0x577ab8.count + _0x298ba4.count;
  const _0x2959a1 = _0x1d197f.size + _0x392302.size + _0x289280.size + _0x577ab8.size + _0x298ba4.size;
  const _0x1ac278 = os.totalmem();
  const _0x27dde7 = os.freemem();
  const _0x3762f5 = _0x1ac278 - _0x27dde7;
  const _0x487b6e = process.memoryUsage();
  const _0x19fb76 = _0x487b6e.rss;
  const _0x4c099e = _0x487b6e.heapUsed;
  let _0x1a62bc = 0;
  let _0x2d6fb1 = 0;
  try {
    const {
      execSync: _0x31dc2e
    } = require("child_process");
    const _0x374d6c = _0x31dc2e("df / --output=used,size -k | tail -1").toString().trim();
    const [_0x5ae48d, _0x2723e3] = _0x374d6c.split(/\s+/).map(Number);
    _0x1a62bc = _0x5ae48d * 1024;
    _0x2d6fb1 = _0x2723e3 * 1024;
  } catch (_0xea338c) {}
  await _0x3f58af("" + _0x1d197f.count + " files — " + formatSize(_0x1d197f.size) + "\n┃\n┃ 💬 *Message cache*\n" + _0x392302.count + " files — " + formatSize(_0x392302.size) + "\n┃\n┃ 📸 *Status cache*\n" + _0x289280.count + " files — " + formatSize(_0x289280.size) + "\n┃\n┃ 👁️ *View-once cache*\n" + _0x577ab8.count + " files — " + formatSize(_0x577ab8.size) + "\n┃\n┃ 🔑 *Session files*\n" + _0x298ba4.count + " files — " + formatSize(_0x298ba4.size) + "\n┃\n┃ 🗑️ *Total temp:* " + _0x38a7d2 + " files — " + formatSize(_0x2959a1) + "\n┃ 📁 *Temp Folders:*\n┃\n┃ 💾 *Media cache*\n┃    ┃ 🖥️ *System Resources:*\n┃\n┃ 🧠 *RAM Usage*\n" + formatSize(_0x3762f5) + " / " + formatSize(_0x1ac278) + "\n" + progressBar(_0x3762f5, _0x1ac278) + "\n┃\n┃ 🤖 *Bot RAM (RSS)*\n" + formatSize(_0x19fb76) + "\n┃\n┃ 🔋 *Bot Heap*\n" + formatSize(_0x4c099e) + "\n" + (_0x2d6fb1 > 0 ? "┃\n┃ 💿 *Disk Usage*\n" + formatSize(_0x1a62bc) + " / " + formatSize(_0x2d6fb1) + "\n" + progressBar(_0x1a62bc, _0x2d6fb1) + "\n" : "") + "╰───────────────━⊷");
};