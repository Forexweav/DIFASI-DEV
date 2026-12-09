const axios = require("axios");
module.exports = async _0x174049 => {
  const {
    msg: _0x5cd9a6,
    jid: _0x70b86c,
    sock: _0x1848c9,
    reply: _0xb561d5
  } = _0x174049;
  try {
    const {
      data: _0x282827
    } = await axios.get("https://shizoapi.onrender.com/api/texts/flirt?apikey=shizo", {
      timeout: 10000
    });
    await _0x1848c9.sendMessage(_0x70b86c, {
      text: _0x282827.result
    }, {
      quoted: _0x5cd9a6
    });
  } catch (_0x503c5d) {
    await _0xb561d5("❌ Failed to get flirt message. Try again!");
  }
};