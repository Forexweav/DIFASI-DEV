const fs = require("fs");
module.exports = function (_0x13c604) {
  const {
    botName: _0x18cb36,
    p: _0x11c575,
    ping: _0x5931d5,
    ramPercent: _0x5a5fbc,
    progressBar: _0x9a10ca,
    ramLabel: _0x233f70,
    version: _0x5f3aad,
    mode: _0x101a2c,
    time: _0x525f01,
    uptime: _0x16e79c,
    cmdCount: _0x5453c0,
    quote: _0x3142fc,
    timezone: _0x1e6945,
    categories: _0x105416,
    menuVideoPath: _0xfe3e5d,
    developer: _0x13a5ab
  } = _0x13c604;
  let _0x2e7ea0 = "╭───────────────━⊷\n┃ 🤖 " + _0x18cb36 + " 🤖\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 🛠️ Prefix: " + (_0x11c575 || "none") + "\n┃ 💾 Host: Panel\n┃ ⚡ Speed: " + _0x5931d5 + "\n┃ 💿 Ram : [" + _0x9a10ca + "] " + _0x5a5fbc + "% \n┃ 📊 *Usage:* " + _0x233f70 + "\n┃ 💻 Version: " + _0x5f3aad + "\n┃ 🛡️ Mode: " + _0x101a2c.toUpperCase() + "\n┃ 🕐 Time: " + _0x525f01 + "\n┃ 🌐 *Timezone:* " + _0x1e6945 + "\n┃ ⏱️ Uptime: " + _0x16e79c + "\n┃ 🧩 Modules: " + _0x5453c0 + "+\n┃ 🥤 Developer: " + _0x13a5ab + "\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 💬 Quote:\n┃ " + _0x3142fc + "\n╰───────────────━⊷\n\n";
  for (const _0x15ec84 of _0x105416) {
    _0x2e7ea0 += "╭─┴❍「 " + _0x15ec84.name + " 」❍\n";
    for (const _0x27a423 of _0x15ec84.commands) {
      _0x2e7ea0 += "│★ " + _0x11c575 + _0x27a423 + "\n";
    }
    _0x2e7ea0 += "╰─┬────────❍\n\n";
  }
  _0x2e7ea0 += "> " + _0x18cb36 + " | Made With Love By " + _0x13a5ab;
  if (_0xfe3e5d && fs.existsSync(_0xfe3e5d)) {
    return {
      video: fs.readFileSync(_0xfe3e5d),
      caption: _0x2e7ea0,
      mimetype: "video/mp4"
    };
  } else {
    return {
      text: _0x2e7ea0
    };
  }
};