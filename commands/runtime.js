const {
  formatUptime
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x44098c => {
  const {
    sock: _0x3efe7f,
    jid: _0x2e4d9a,
    msg: _0x4ecb08
  } = _0x44098c;
  const _0x55c466 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x18bcfc = formatUptime(process.uptime());
  const _0x511d5d = Date.now();
  const _0xd96c4d = await _0x3efe7f.sendMessage(_0x2e4d9a, {
    text: "⏳ _Checking..._"
  }, {
    quoted: _0x4ecb08
  });
  const _0x59eb26 = Date.now() - _0x511d5d;
  await _0x3efe7f.sendMessage(_0x2e4d9a, {
    text: "🔹 *Speed:* " + _0x59eb26 + " ms 🔸\n🔸 *Running For:* " + _0x18bcfc + " 🟢\n> _" + _0x55c466 + " is on Fire 🔥_",
    edit: _0xd96c4d.key
  });
};