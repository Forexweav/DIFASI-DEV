const axios = require("axios");
module.exports = async _0x2968d1 => {
  const {
    sock: _0x1f56fe,
    msg: _0x40ad4c,
    jid: _0x1e8dba,
    reply: _0x1ca848
  } = _0x2968d1;
  const _0x105292 = "https://github.com/Forexweav/DIFASI-DEV/archive/refs/heads/main.zip";
  try {
    await _0x1ca848("*📦 Delivering Package..*");
    const {
      data: _0x36857d,
      headers: _0xf8a099
    } = await axios.get(_0x105292, {
      responseType: "arraybuffer",
      headers: {
        "User-Agent": "VanguardBot/2.0"
      },
      timeout: 60000,
      maxContentLength: 104857600
    });
    const _0x24ded0 = Buffer.from(_0x36857d);
    const _0x2265f8 = (_0x24ded0.length / 1024 / 1024).toFixed(2);
    await _0x1f56fe.sendMessage(_0x1e8dba, {
      document: _0x24ded0,
      mimetype: "application/zip",
      fileName: "DIFASI-DEV-main.zip",
      caption: "*🤖 DIFASI BOT LATEST*\n\n*Size:* " + _0x2265f8 + " MB\n*Source:* github.com/Forexweav/DIFASI-DEV\n\n> _Latest commit build_"
    }, {
      quoted: _0x40ad4c
    });
  } catch (_0x25be04) {
    console.error("File cmd error:", _0x25be04.message);
    await _0x1ca848("╭───────────────━⊷\n┃ 📦 *DIFASI BOT FILE*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ _Direct download failed (file too large for WhatsApp)_\n┃ _Get it here:_\n" + ("┃ 🔗 " + _0x105292 + "\n") + "╰───────────────━⊷");
  }
};