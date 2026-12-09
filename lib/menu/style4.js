module.exports = function (_0x40538c) {
  const {
    botName: _0x2664c9,
    p: _0xba0efd,
    time: _0x3f455c,
    uptime: _0x548398,
    categories: _0x185e4e,
    mentions: _0x3028f,
    developer: _0x5c8d4a
  } = _0x40538c;
  const _0x538105 = _0x185e4e.slice(0, 10).map(_0x455c36 => ({
    title: _0x455c36.name,
    rows: _0x455c36.commands.slice(0, 50).map(_0x30907f => ({
      header: "",
      title: "" + _0xba0efd + _0x30907f,
      description: "",
      id: "menu_" + _0x30907f
    }))
  }));
  return {
    text: "🤖 *" + _0x2664c9 + "* — Command List\n🥤 Dev: " + _0x5c8d4a,
    footer: "🕐 " + _0x3f455c + "  ⏱️ " + _0x548398,
    buttonText: "📂 Select Category",
    sections: _0x538105,
    mentions: _0x3028f
  };
};