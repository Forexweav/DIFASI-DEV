const os = require("os");
const {
  formatUptime,
  formatBytes
} = require("../lib/utils");
module.exports = async _0x11bc03 => {
  const {
    reply: _0xa3ddd1,
    sock: _0x11da80,
    jid: _0x43c69e,
    msg: _0x36c14e
  } = _0x11bc03;
  const _0x38a73c = Date.now();
  await _0x11da80.sendMessage(_0x43c69e, {
    text: "📡 Fetching detailed info..."
  }, {
    quoted: _0x36c14e
  });
  const _0x379e0d = Date.now() - _0x38a73c;
  const _0x34db2c = os.totalmem();
  const _0x34cd56 = os.freemem();
  const _0x492193 = _0x34db2c - _0x34cd56;
  const _0x11ea23 = formatUptime(process.uptime());
  const _0x18523c = os.cpus();
  const _0x5c948b = _0x18523c[0]?.model || "Unknown";
  const _0x4fcc2a = _0x18523c.length;
  await _0xa3ddd1("┃ 🏓 *Ping:* " + _0x379e0d + "ms\n┃ ⏱️ *Uptime:* " + _0x11ea23 + "\n┃\n┃ 💾 *Memory*\n┃ • Total: " + formatBytes(_0x34db2c) + "\n┃ • Used:  " + formatBytes(_0x492193) + "\n┃ • Free:  " + formatBytes(_0x34cd56) + "\n┃\n┃ 🖥️ *CPU*\n┃ • Model: " + _0x5c948b + "\n┃ • Cores: " + _0x4fcc2a + "\n┃\n┃ 🟢 Bot is running smoothly!\n╰───────────────━⊷");
};