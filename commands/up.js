const {
  formatUptime
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x30aba6 => {
  const {
    sock: _0x36354a,
    jid: _0x26a32d,
    msg: _0x38f3ec
  } = _0x30aba6;
  const _0x53c296 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x1f5738 = formatUptime(process.uptime());
  const _0x346365 = Date.now();
  const _0x56f348 = await _0x36354a.sendMessage(_0x26a32d, {
    text: "⏳ _Checking..._"
  }, {
    quoted: _0x38f3ec
  });
  const _0x55c791 = Date.now() - _0x346365;
  await _0x36354a.sendMessage(_0x26a32d, {
    text: "🔹 *Speed:* " + _0x55c791 + " ms 🔸\n🔸 *Alive For:* " + _0x1f5738 + " 🟢\n> _" + _0x53c296 + " is on Fire 🔥_",
    edit: _0x56f348.key
  });
};