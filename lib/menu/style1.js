const fs = require("fs");
module.exports = function (_0xbf9821) {
  const {
    botName: _0x323361,
    p: _0x4a7f96,
    owner: _0x5eb140,
    senderNum: _0x56a9dc,
    ping: _0x2eaeda,
    ramPercent: _0x43df63,
    progressBar: _0x40ab13,
    ramLabel: _0x10abf2,
    version: _0x32c23e,
    mode: _0x180420,
    time: _0x7a177e,
    uptime: _0x5c3c58,
    cmdCount: _0x492d5e,
    timezone: _0x45b2fa,
    quote: _0x1fa0b5,
    categories: _0x33b91e,
    mentions: _0x3a3e60,
    menuImagePath: _0x4c77c5,
    developer: _0x58f9dc
  } = _0xbf9821;
  let _0x1f98ec = "╭───────────────━⊷\n┃ *🤖 " + _0x323361 + " 🤖*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 🧑‍💻 *Owner:* @" + _0x5eb140 + "\n┃ 🛠️ *Prefix:* " + (_0x4a7f96 || "none") + "\n┃ 👥 *User:* @" + _0x56a9dc + "\n┃ 💾 *Host:* Panel\n┃ ⚡ *Speed:* " + _0x2eaeda + "\n┃ 💿 *Ram* : [" + _0x40ab13 + "] " + _0x43df63 + "% \n┃ 📊 *Usage:* " + _0x10abf2 + "\n┃ 💻 *Version:* " + _0x32c23e + "\n┃ 🛡️ *Mode:* " + _0x180420.toUpperCase() + "\n┃ 🕐 *Time:* " + _0x7a177e + "\n┃ 🌐 *Timezone:* " + _0x45b2fa + "\n┃ ⏱️ *Uptime:* " + _0x5c3c58 + "\n┃ 🧩 *Modules:* " + _0x492d5e + "+\n┃ 🥤 *Developer:* " + _0x58f9dc + "\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 💬 *Quote:*\n┃ " + _0x1fa0b5 + "\n╰───────────────━⊷\n\n";
  for (const _0x4bc51d of _0x33b91e) {
    _0x1f98ec += "╭─┴❍「 " + _0x4bc51d.name + " 」❍\n";
    for (const _0x210dc8 of _0x4bc51d.commands) {
      _0x1f98ec += "│★ " + _0x4a7f96 + _0x210dc8 + "\n";
    }
    _0x1f98ec += "╰─┬────────❍\n\n";
  }
  _0x1f98ec += "> *🤖 " + _0x323361 + "* | Made With Love By " + _0x58f9dc;
  const _0x1070c9 = {
    mentions: _0x3a3e60
  };
  if (_0x4c77c5 && fs.existsSync(_0x4c77c5)) {
    _0x1070c9.image = fs.readFileSync(_0x4c77c5);
    _0x1070c9.caption = _0x1f98ec;
  } else {
    _0x1070c9.text = _0x1f98ec;
  }
  return _0x1070c9;
};