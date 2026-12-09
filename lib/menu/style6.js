module.exports = function (_0x407ccf) {
  const {
    botName: _0x59687c,
    p: _0x205c38,
    owner: _0x1f915e,
    senderNum: _0x46edcd,
    ping: _0x2b68a6,
    ramPercent: _0x2f8944,
    progressBar: _0x1a9858,
    version: _0x4e8e1b,
    mode: _0x195285,
    time: _0x21c19a,
    uptime: _0x1bac13,
    cmdCount: _0x4a69c1,
    quote: _0x1bec49,
    categories: _0x554b17,
    mentions: _0x4b183f,
    ramLabel: _0x34543b,
    timezone: _0x18acf2,
    developer: _0x4408e0
  } = _0x407ccf;
  let _0x118a54 = "╭───────────────━⊷\n┃ *🤖 " + _0x59687c + " 🤖*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 🧑‍💻 *Owner:* @" + _0x1f915e + "\n┃ 🛠️ *Prefix:* " + (_0x205c38 || "none") + "\n┃ 👥 *User:* @" + _0x46edcd + "\n┃ 💾 *Host:* Panel\n┃ ⚡ *Speed:* " + _0x2b68a6 + "\n┃ 💿 *Ram* : [" + _0x1a9858 + "] " + _0x2f8944 + "% \n┃ 📊 *Usage:* " + _0x34543b + "\n┃ 💻 *Version:* " + _0x4e8e1b + "\n┃ 🛡️ *Mode:* " + _0x195285.toUpperCase() + "\n┃ 🕐 *Time:* " + _0x21c19a + "\n┃ 🌐 *Timezone:* " + _0x18acf2 + "\n┃ ⏱️ *Uptime:* " + _0x1bac13 + "\n┃ 🧩 *Modules:* " + _0x4a69c1 + "+\n┃ 🥤 *Developer:* " + _0x4408e0 + "\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 💬 *Quote:*\n┃ " + _0x1bec49 + "\n╰───────────────━⊷\n\n";
  for (const _0xaba7d2 of _0x554b17) {
    _0x118a54 += "╭─┴❍「 " + _0xaba7d2.name + " 」❍\n";
    for (const _0xdcecf of _0xaba7d2.commands) {
      _0x118a54 += "│★ " + _0x205c38 + _0xdcecf + "\n";
    }
    _0x118a54 += "╰─┬────────❍\n\n";
  }
  _0x118a54 += "> *🤖 " + _0x59687c + "* | Made With Love By " + _0x4408e0;
  const _0x41803d = Buffer.from("PK\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0", "binary");
  return {
    document: _0x41803d,
    mimetype: "application/zip",
    fileName: _0x59687c.replace(/ /g, "_") + "_menu.zip",
    caption: _0x118a54,
    mentions: _0x4b183f
  };
};