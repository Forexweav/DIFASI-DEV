const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x444e98 => {
  const {
    sock: _0x2617bc,
    jid: _0x541523,
    msg: _0xd3a57a
  } = _0x444e98;
  const _0x4e093a = config.botName || defaults.botName || "DIFASI BOT";
  const _0x7f2872 = Date.now();
  const _0x3c12b7 = await _0x2617bc.sendMessage(_0x541523, {
    text: "🔸 Checking !🔹"
  }, {
    quoted: _0xd3a57a
  });
  const _0x4f6806 = Date.now() - _0x7f2872;
  await _0x2617bc.sendMessage(_0x541523, {
    text: "🔸 *" + _0x4e093a + "* 🔹\n⚡️ *Latency:* " + _0x4f6806 + " ms",
    edit: _0x3c12b7.key
  });
};