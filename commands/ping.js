const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x63bd27 => {
  const {
    sock: _0x1e62b2,
    jid: _0x38264b,
    msg: _0x49e1c1
  } = _0x63bd27;
  const _0x3a13c1 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x425cc4 = Date.now();
  const _0x29e3d8 = await _0x1e62b2.sendMessage(_0x38264b, {
    text: "🔸 Pong !🔹"
  }, {
    quoted: _0x49e1c1
  });
  const _0x619e44 = Date.now() - _0x425cc4;
  await _0x1e62b2.sendMessage(_0x38264b, {
    text: "🔸 *" + _0x3a13c1 + "* 🔹\n⚡️ *Speed:* " + _0x619e44 + " ms",
    edit: _0x29e3d8.key
  });
};