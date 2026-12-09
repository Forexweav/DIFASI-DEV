const axios = require("axios");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x50dcba => {
  const {
    sock: _0x48dcf5,
    msg: _0x3fa084,
    jid: _0x169db0,
    reply: _0x5584cd
  } = _0x50dcba;
  try {
    const {
      data: _0x21b8db
    } = await axios.get("https://uselessfacts.jsph.pl/random.json?language=en", {
      timeout: 10000
    });
    const _0x146030 = config.botName || defaults.botName || "DIFASI BOT";
    await _0x48dcf5.sendMessage(_0x169db0, {
      text: "🧠 *DID YOU KNOW?*\n" + _0x21b8db.text + "\n> _" + _0x146030 + "_"
    }, {
      quoted: _0x3fa084
    });
  } catch (_0x46d979) {
    await _0x5584cd("❌ Could not fetch a fact right now. Try again!");
  }
};