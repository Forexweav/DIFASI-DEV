const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x2eec50 => {
  const {
    sock: _0x38d0c8,
    jid: _0x256418,
    msg: _0x363e96
  } = _0x2eec50;
  const _0x50cb1d = config.botName || defaults.botName || "DIFASI BOT";
  const _0x420c4c = Date.now();
  const _0x468064 = await _0x38d0c8.sendMessage(_0x256418, {
    text: "🔸 Calculating !🔹"
  }, {
    quoted: _0x363e96
  });
  const _0x311746 = Date.now() - _0x420c4c;
  await _0x38d0c8.sendMessage(_0x256418, {
    text: "🔸 *" + _0x50cb1d + "* 🔹\n⚡️ *Result Speed:* " + _0x311746 + " ms",
    edit: _0x468064.key
  });
};