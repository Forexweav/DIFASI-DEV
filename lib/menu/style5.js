module.exports = function (_0x3b7a3b) {
  const {
    botName: _0x1b3c77,
    p: _0x3f18b7,
    ping: _0x52a095,
    ramPercent: _0x4c4abb,
    progressBar: _0x20e066,
    version: _0x29c7cd,
    mode: _0x594696,
    time: _0x385de3,
    uptime: _0x148c09,
    cmdCount: _0x48ba42,
    quote: _0x12272a,
    categories: _0x217d82,
    timezone: _0x4120f5,
    ramLabel: _0x52f4d9,
    developer: _0x193207
  } = _0x3b7a3b;
  let _0x40c995 = "╭───────────────━⊷\n┃ 🤖 " + _0x1b3c77 + " 🤖\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 🛠️ Prefix: " + (_0x3f18b7 || "none") + "\n┃ 💾 Host: Panel\n┃ ⚡ Speed: " + _0x52a095 + "\n┃ 💿 *Ram* : [" + _0x20e066 + "] " + _0x4c4abb + "% \n┃ 📊 *Usage:* " + _0x52f4d9 + "\n┃ 💻 Version: " + _0x29c7cd + "\n┃ 🛡️ Mode: " + _0x594696.toUpperCase() + "\n┃ 🕐 Time: " + _0x385de3 + "\n┃ 🌐 *Timezone:* " + _0x4120f5 + "\n┃ ⏱️ Uptime: " + _0x148c09 + "\n┃ 🧩 Modules: " + _0x48ba42 + "+\n┃ 🥤 Developer: " + _0x193207 + "\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 💬 Quote:\n┃ " + _0x12272a + "\n╰───────────────━⊷\n\n";
  for (const _0x1b80dc of _0x217d82) {
    _0x40c995 += "╭─┴❍「 " + _0x1b80dc.name + " 」❍\n";
    for (const _0x5d8bae of _0x1b80dc.commands) {
      _0x40c995 += "│★ " + _0x3f18b7 + _0x5d8bae + "\n";
    }
    _0x40c995 += "╰─┬────────❍\n\n";
  }
  _0x40c995 += "> " + _0x1b3c77 + " | Made With Love By " + _0x193207;
  const _0x571b7f = [{
    text: "🔗 Copy Repo Link",
    copy: "https://github.com/Forexweav/DIFASI-DEV/fork"
  }, {
    text: "📦 Download Zip",
    url: "https://github.com/Forexweav/DIFASI-DEV/archive/refs/heads/main.zip",
    useWebview: false
  }];
  return {
    text: ".",
    footer: _0x40c995,
    nativeFlow: _0x571b7f
  };
};