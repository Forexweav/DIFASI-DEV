const axios = require("axios");
module.exports = async _0x35c67e => {
  const {
    sock: _0x3591ae,
    msg: _0x336fd6,
    jid: _0x54c73d,
    reply: _0x48115a
  } = _0x35c67e;
  try {
    const {
      data: _0x51dbb3
    } = await axios.get("https://shizoapi.onrender.com/api/texts/lovenight?apikey=shizo", {
      timeout: 10000
    });
    await _0x3591ae.sendMessage(_0x54c73d, {
      text: _0x51dbb3.result
    }, {
      quoted: _0x336fd6
    });
  } catch (_0x2b47a5) {
    await _0x48115a("❌ Failed to get goodnight message. Try again!");
  }
};