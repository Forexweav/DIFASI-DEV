const path = require("path");
const fs = require("fs");
module.exports = async _0xf4c58a => {
  const {
    sock: _0x35c803,
    msg: _0x8a0768,
    jid: _0x3a8d99,
    reply: _0xd74838
  } = _0xf4c58a;
  try {
    let _0x393688 = "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x393688 += "┃ 🔗 *DIFASI BOT PAIR*\n";
    _0x393688 += "";
    _0x393688 += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x393688 += "┃ _Get your session ID to deploy the bot_\n";
    _0x393688 += "";
    _0x393688 += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x393688 += "┃ 🔹 *Pair Code 1*\n";
    _0x393688 += "┃ https://vanguardmdpair.up.railway.app/\n";
    _0x393688 += "┃\n";
    _0x393688 += "┃ 🔸 *Pair Code 2*\n";
    _0x393688 += "┃ https://vanguardmdpair.onrender.com/\n";
    _0x393688 += "";
    _0x393688 += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x393688 += "┃ ⚠️Keep Your Credentials Secure!!\n";
    _0x393688 += "";
    _0x393688 += "💥 *DIFASI BOT* 💥";
    try {
      const _0x3885b8 = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
      if (fs.existsSync(_0x3885b8)) {
        const _0x16d0ee = fs.readFileSync(_0x3885b8);
        await _0x35c803.sendMessage(_0x3a8d99, {
          image: _0x16d0ee,
          caption: _0x393688
        }, {
          quoted: _0x8a0768
        });
      } else {
        await _0xd74838(_0x393688);
      }
    } catch (_0x439e93) {
      await _0xd74838(_0x393688);
    }
  } catch (_0xe3aca9) {
    await _0xd74838("┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷");
  }
};