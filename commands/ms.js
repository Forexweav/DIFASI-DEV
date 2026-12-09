const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5099f5 => {
  const {
    sock: _0x2cc7b9,
    jid: _0x1eb25a,
    msg: _0x38380d
  } = _0x5099f5;
  const _0x2c67fb = config.botName || defaults.botName || "DIFASI BOT";
  const _0x5cbbd0 = Date.now();
  const _0x3fa402 = await _0x2cc7b9.sendMessage(_0x1eb25a, {
    text: "🔸 checking !🔹"
  }, {
    quoted: _0x38380d
  });
  const _0x247443 = Date.now() - _0x5cbbd0;
  await _0x2cc7b9.sendMessage(_0x1eb25a, {
    text: "🔸 *" + _0x2c67fb + "* 🔹\n⚡️ *Bot Speed:* " + _0x247443 + " ms",
    edit: _0x3fa402.key
  });
};