const {
  formatUptime
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5987a7 => {
  const {
    sock: _0x319428,
    jid: _0x412cd1,
    msg: _0x23c1e3
  } = _0x5987a7;
  const _0x300cb3 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x3471a8 = formatUptime(process.uptime());
  const _0x4d647c = Date.now();
  const _0x5d250c = await _0x319428.sendMessage(_0x412cd1, {
    text: "⏳ _Checking..._"
  }, {
    quoted: _0x23c1e3
  });
  const _0x5f5dbe = Date.now() - _0x4d647c;
  await _0x319428.sendMessage(_0x412cd1, {
    text: "🔹 *Speed:* " + _0x5f5dbe + " ms 🔸\n🔸 *Alive For:* " + _0x3471a8 + " 🟢\n> _" + _0x300cb3 + " is on Fire 🔥_",
    edit: _0x5d250c.key
  });
};