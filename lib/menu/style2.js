module.exports = function (_0x481de5) {
  const {
    botName: _0x493ded,
    p: _0x17e251,
    owner: _0x4b5d91,
    senderNum: _0x4e73a9,
    ping: _0x2d627e,
    ramPercent: _0x274306,
    progressBar: _0x2dab45,
    version: _0x1bd182,
    mode: _0x3d7687,
    time: _0x2b1503,
    uptime: _0x5f1988,
    cmdCount: _0x588a24,
    quote: _0x6b77f4,
    categories: _0x5c466c,
    mentions: _0x235a13,
    ramLabel: _0x35077,
    timezone: _0x4c4888,
    developer: _0x49e023
  } = _0x481de5;
  let _0x5eb1fd = "╭───────────────━⊷\n┃ *🤖 " + _0x493ded + " 🤖*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 🧑‍💻 *Owner:* @" + _0x4b5d91 + "\n┃ 🛠️ *Prefix:* " + (_0x17e251 || "none") + "\n┃ 👥 *User:* @" + _0x4e73a9 + "\n┃ 💾 *Host:* Panel\n┃ ⚡ *Speed:* " + _0x2d627e + "\n┃ 💿 *Ram* : [" + _0x2dab45 + "] " + _0x274306 + "% \n┃ 📊 *Usage:* " + _0x35077 + "\n┃ 💻 *Version:* " + _0x1bd182 + "\n┃ 🛡️ *Mode:* " + _0x3d7687.toUpperCase() + "\n┃ 🕐 *Time:* " + _0x2b1503 + "\n┃ 🌐 *Timezone:* " + _0x4c4888 + "\n┃ ⏱️ *Uptime:* " + _0x5f1988 + "\n┃ 🧩 *Modules:* " + _0x588a24 + "+\n┃ 🥤 *Developer:* " + _0x49e023 + "\n╰───────────────━⊷\n╭───────────────━⊷\n┃ 💬 *Quote:*\n┃ " + _0x6b77f4 + "\n╰───────────────━⊷\n\n";
  for (const _0x77fb9c of _0x5c466c) {
    _0x5eb1fd += "╭─┴❍「 " + _0x77fb9c.name + " 」❍\n";
    for (const _0x35116e of _0x77fb9c.commands) {
      _0x5eb1fd += "│★ " + _0x17e251 + _0x35116e + "\n";
    }
    _0x5eb1fd += "╰─┬────────❍\n\n";
  }
  _0x5eb1fd += "> *🤖 " + _0x493ded + "* | Made With Love By " + _0x49e023;
  return {
    text: _0x5eb1fd,
    mentions: _0x235a13
  };
};