const os = require("os");
const {
  formatBytes,
  formatUptime
} = require("../lib/utils");
module.exports = async _0x20e41e => {
  const {
    reply: _0x1518b8
  } = _0x20e41e;
  const _0x1894de = os.platform();
  const _0x115f46 = os.release();
  const _0x5914bd = os.arch();
  const _0x9b4721 = os.hostname();
  const _0x4f2b35 = os.totalmem();
  const _0xb33d08 = os.freemem();
  const _0x58d690 = _0x4f2b35 - _0xb33d08;
  const _0x115d69 = (_0x58d690 / _0x4f2b35 * 100).toFixed(1);
  const _0x4e6b06 = formatUptime(os.uptime());
  const _0x336b3b = formatUptime(process.uptime());
  const _0x148fba = process.version;
  const _0x17c3c8 = os.cpus();
  const _0x5d2fb7 = _0x17c3c8[0]?.model || "Unknown";
  await _0x1518b8("┃ 🖥️ *OS Info*\n┃ • Platform: " + _0x1894de + "\n┃ • Release: " + _0x115f46 + "\n┃ • Arch: " + _0x5914bd + "\n┃ • Hostname: " + _0x9b4721 + "\n┃\n┃ 💾 *Memory*\n┃ • Total: " + formatBytes(_0x4f2b35) + "\n┃ • Used:  " + formatBytes(_0x58d690) + " (" + _0x115d69 + "%)\n┃ • Free:  " + formatBytes(_0xb33d08) + "\n┃\n┃ 🖥️ *CPU*\n┃ • " + _0x5d2fb7 + "\n┃ • Cores: " + _0x17c3c8.length + "\n┃\n┃ ⏱️ *Uptime*\n┃ • System: " + _0x4e6b06 + "\n┃ • Bot: " + _0x336b3b + "\n┃\n┃ 🟢 *Node.js:* " + _0x148fba + "\n╰───────────────━⊷");
};