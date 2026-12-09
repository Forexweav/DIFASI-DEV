const path = require("path");
const fs = require("fs");
module.exports = async _0xb1a83 => {
  const {
    sock: _0x49e526,
    msg: _0x4b40c3,
    jid: _0x2b2fed,
    reply: _0x4e105d
  } = _0xb1a83;
  try {
    let _0x212dea = "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x212dea += "┃ 🔗 *DIFASI BOT PAIR*\n";
    _0x212dea += "";
    _0x212dea += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x212dea += "┃ _Get your session ID to deploy the bot_\n";
    _0x212dea += "";
    _0x212dea += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x212dea += "┃ 🔹 *Pair Code 1*\n";
    _0x212dea += "┃ https://vanguardmdpair.up.railway.app/\n";
    _0x212dea += "┃\n";
    _0x212dea += "┃ 🔸 *Pair Code 2*\n";
    _0x212dea += "┃ https://vanguardmdpair.onrender.com/\n";
    _0x212dea += "";
    _0x212dea += "┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷";
    _0x212dea += "┃ ⚠️Keep Your Credentials Secure!!\n";
    _0x212dea += "";
    _0x212dea += "💥 *DIFASI BOT* 💥";
    try {
      const _0x360785 = path.join(__dirname, "..", "assets", "backup", "botimage.jpg");
      if (fs.existsSync(_0x360785)) {
        const _0x1bd378 = fs.readFileSync(_0x360785);
        await _0x49e526.sendMessage(_0x2b2fed, {
          image: _0x1bd378,
          caption: _0x212dea
        }, {
          quoted: _0x4b40c3
        });
      } else {
        await _0x4e105d(_0x212dea);
      }
    } catch (_0x388ef0) {
      await _0x4e105d(_0x212dea);
    }
  } catch (_0xe9a34c) {
    await _0x4e105d("┃ 🔹 https://vanguardmdpair.up.railway.app/\n┃ 🔸 https://vanguardmdpair.onrender.com/\n╰───────────────━⊷");
  }
};