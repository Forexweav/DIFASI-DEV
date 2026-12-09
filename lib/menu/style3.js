module.exports = function (_0x5cf827) {
  const {
    botName: _0x3f20c8,
    p: _0xc1ad7b,
    ping: _0x42a630,
    ramPercent: _0x4996da,
    progressBar: _0x404458,
    version: _0x3152f7,
    mode: _0x43607f,
    time: _0x314325,
    uptime: _0x304e21,
    cmdCount: _0x1a7ca3,
    quote: _0x54d450,
    timezone: _0x1263ae,
    categories: _0x3cc7d1,
    ramLabel: _0x4655ed,
    developer: _0x298035
  } = _0x5cf827;
  let _0x1fc83a = "╭─────────────━⊷\n┃ 🤖 " + _0x3f20c8 + " 🤖\n╰─────────────━⊷\n╭─────────────━⊷\n┃ 🛠️ Prefix: " + (_0xc1ad7b || "none") + "\n┃ 💾 Host: Panel\n┃ ⚡ Speed: " + _0x42a630 + "\n┃ 💿 *Ram* : [" + _0x404458 + "] " + _0x4996da + "% \n┃ 📊 *Usage:* " + _0x4655ed + "\n┃ 💻 Version: " + _0x3152f7 + "\n┃ 🛡️ Mode: " + _0x43607f.toUpperCase() + "\n┃ 🕐 Time: " + _0x314325 + "\n┃ 🌐 *Timezone:* " + _0x1263ae + "\n┃ ⏱️ Uptime: " + _0x304e21 + "\n┃ 🧩 Modules: " + _0x1a7ca3 + "+\n┃ 🥤 Developer: " + _0x298035 + "\n╰─────────────━⊷\n╭─────────────━⊷\n┃ 💬 Quote:\n┃ " + _0x54d450 + "\n╰─────────────━⊷\n\n";
  for (const _0xf7635f of _0x3cc7d1) {
    _0x1fc83a += "╭─┴❍「 " + _0xf7635f.name + " 」❍\n";
    for (const _0x1c227c of _0xf7635f.commands) {
      _0x1fc83a += "│★ " + _0xc1ad7b + _0x1c227c + "\n";
    }
    _0x1fc83a += "╰─┬────────❍\n\n";
  }
  _0x1fc83a += "> " + _0x3f20c8 + " | Made With Love By " + _0x298035;
  return {
    text: _0x1fc83a,
    requestPaymentFrom: "0@s.whatsapp.net"
  };
};