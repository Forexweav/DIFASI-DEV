const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x552d33 => {
  const {
    sock: _0x356c1f,
    jid: _0x4ed4bf,
    msg: _0x567394
  } = _0x552d33;
  const _0x50144c = config.botName || defaults.botName || "DIFASI BOT";
  const _0x42be5a = Date.now();
  const _0xa3ac36 = await _0x356c1f.sendMessage(_0x4ed4bf, {
    text: "🔸 Pong !🔹"
  }, {
    quoted: _0x567394
  });
  const _0x45724a = Date.now() - _0x42be5a;
  await _0x356c1f.sendMessage(_0x4ed4bf, {
    text: "🔸 *" + _0x50144c + "* 🔹\n⚡️ *Speed:* " + _0x45724a + " ms",
    edit: _0xa3ac36.key
  });
};