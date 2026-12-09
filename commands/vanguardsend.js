const {
  isSudo
} = require("../lib/utils");
module.exports = async _0x3441b6 => {
  const {
    sock: _0x44ef80,
    reply: _0x5f4a8e,
    args: _0x31cdd3
  } = _0x3441b6;
  if (!_0x3441b6.isSudo) {
    return _0x5f4a8e("❌ Only owner/sudo can use this command!");
  }
  const _0x54dbdd = _0x31cdd3[0]?.toLowerCase();
  const _0x19acca = _0x54dbdd === "close" || _0x54dbdd === "open" ? _0x31cdd3[1] : _0x31cdd3[0];
  if (!_0x19acca) {
    return _0x5f4a8e("Usage:\n.vanguardsend <group_link>               → join + send 3 messages\n.vanguardsend <group_link> | msg1 | msg2 | msg3\n.vanguardsend close <group_link>\n.vanguardsend open <group_link>");
  }
  const _0x3ede03 = _0x19acca.split("chat.whatsapp.com/")[1];
  if (!_0x3ede03) {
    return _0x5f4a8e("❌ Invalid group link!");
  }
  try {
    const _0x21797c = await _0x44ef80.groupAcceptInvite(_0x3ede03);
    if (_0x54dbdd === "close" || _0x54dbdd === "open") {
      await _0x44ef80.groupSettingUpdate(_0x21797c, _0x54dbdd === "close" ? "announcement" : "not_announcement");
      await _0x44ef80.sendMessage(_0x21797c, {
        text: "⚙️ Group has been " + (_0x54dbdd === "close" ? "closed" : "opened") + " by DIFASI BOT"
      });
      return _0x5f4a8e("✅ Group " + _0x54dbdd + "ed successfully.");
    }
    const _0x12c7e4 = _0x31cdd3.slice(1).join(" ").split("|");
    let _0x670756 = _0x12c7e4.map(_0x326bbf => _0x326bbf.trim()).filter(_0x30aa09 => _0x30aa09).slice(0, 3);
    if (_0x670756.length === 0) {
      _0x670756 = ["🔥 DIFASI BOT has entered", "👀 Am Watching ", "⚡ Wassup yall "];
    }
    for (let _0x48cadd = 0; _0x48cadd < _0x670756.length; _0x48cadd++) {
      await _0x44ef80.sendMessage(_0x21797c, {
        text: _0x670756[_0x48cadd]
      });
      if (_0x48cadd < _0x670756.length - 1) {
        await new Promise(_0x3b751f => setTimeout(_0x3b751f, 900));
      }
    }
    return _0x5f4a8e("✅ Joined group and sent " + _0x670756.length + " messages successfully.");
  } catch (_0x571a62) {
    return _0x5f4a8e("❌ Failed: " + _0x571a62.message);
  }
};