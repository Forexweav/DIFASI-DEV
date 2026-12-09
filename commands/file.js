const axios = require("axios");
module.exports = async _0x2d42e6 => {
  const {
    sock: _0x456ac0,
    msg: _0x540ffc,
    jid: _0x96aba7,
    reply: _0x4c061f
  } = _0x2d42e6;
  const _0x30d8d6 = "https://github.com/Forexweav/DIFASI-DEV/archive/refs/heads/main.zip";
  try {
    await _0x4c061f("*📦 Delivering Package..*");
    const {
      data: _0x524672,
      headers: _0x10545b
    } = await axios.get(_0x30d8d6, {
      responseType: "arraybuffer",
      headers: {
        "User-Agent": "VanguardBot/2.0"
      },
      timeout: 60000,
      maxContentLength: 104857600
    });
    const _0xaf6d5 = Buffer.from(_0x524672);
    const _0x25124b = (_0xaf6d5.length / 1024 / 1024).toFixed(2);
    await _0x456ac0.sendMessage(_0x96aba7, {
      document: _0xaf6d5,
      mimetype: "application/zip",
      fileName: "DIFASI-DEV-main.zip",
      caption: "*🤖 DIFASI BOT LATEST*\n\n*Size:* " + _0x25124b + " MB\n*Source:* github.com/Forexweav/DIFASI-DEV\n\n> _Latest commit build_"
    }, {
      quoted: _0x540ffc
    });
  } catch (_0x575a30) {
    console.error("File cmd error:", _0x575a30.message);
    await _0x4c061f("╭───────────────━⊷\n┃ 📦 *DIFASI BOT FILE*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ _Direct download failed (file too large for WhatsApp)_\n┃ _Get it here:_\n" + ("┃ 🔗 " + _0x30d8d6 + "\n") + "╰───────────────━⊷");
  }
};