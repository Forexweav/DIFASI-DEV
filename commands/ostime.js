const os = require("os");
const {
  execSync
} = require("child_process");
module.exports = async _0x11d278 => {
  const {
    reply: _0x26c72a
  } = _0x11d278;
  try {
    const _0x593fd8 = execSync("date").toString().trim();
    const _0xebf228 = execSync("uptime -p 2>/dev/null || uptime").toString().trim();
    const _0x42bbb2 = execSync("cat /etc/timezone 2>/dev/null || date +%Z").toString().trim();
    const _0x3688bb = Math.floor(process.uptime());
    const _0x8c9cad = Math.floor(_0x3688bb / 3600);
    const _0x1efa37 = Math.floor(_0x3688bb % 3600 / 60);
    const _0x3c772e = _0x3688bb % 60;
    const _0x2721ea = "🖥️ *VPS SYSTEM TIME*\n\n" + ("*System Date:* " + _0x593fd8 + "\n") + ("*Timezone:* " + _0x42bbb2 + "\n") + ("*Host:* " + os.hostname() + "\n") + ("*Platform:* " + os.platform() + " " + os.arch() + "\n") + ("*System Uptime:* " + _0xebf228 + "\n") + ("*Bot Uptime:* " + _0x8c9cad + "h " + _0x1efa37 + "m " + _0x3c772e + "s\n") + ("*RAM:* " + (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + " GB");
    return _0x26c72a(_0x2721ea);
  } catch (_0x1d6d11) {
    return _0x26c72a("❌ ostime error: " + _0x1d6d11.message);
  }
};