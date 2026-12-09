const {
  formatUptime
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x160c47 => {
  const {
    sock: _0x154aa0,
    jid: _0x3681d5,
    msg: _0x12f647
  } = _0x160c47;
  const _0x5b7ece = config.botName || defaults.botName || "DIFASI BOT";
  const _0x2684b6 = formatUptime(process.uptime());
  const _0xb6c39b = Date.now();
  const _0x42165a = await _0x154aa0.sendMessage(_0x3681d5, {
    text: "⏳ _Checking..._"
  }, {
    quoted: _0x12f647
  });
  const _0x577969 = Date.now() - _0xb6c39b;
  await _0x154aa0.sendMessage(_0x3681d5, {
    text: "🔹 *Speed:* " + _0x577969 + " ms 🔸\n🔸 *Alive For:* " + _0x2684b6 + " 🟢\n> _" + _0x5b7ece + " is on Fire 🔥_",
    edit: _0x42165a.key
  });
};