const {
  isSudo
} = require("../lib/utils");
module.exports = async _0x576fed => {
  const {
    sock: _0x282e01,
    reply: _0x4ea6d9,
    args: _0x15402c
  } = _0x576fed;
  if (!_0x576fed.isSudo) {
    return _0x4ea6d9("❌ Only owner/sudo can use this command!");
  }
  const _0x58cd83 = _0x15402c[0];
  if (!_0x58cd83) {
    return _0x4ea6d9("Usage:\n.vanguardspam <group_link> <message>          → spam 1 message 100 times\n.vanguardspam <group_link> | msg1 | msg2 | ...   → send up to 100 different messages");
  }
  const _0x23b1bc = _0x58cd83.split("chat.whatsapp.com/")[1]?.trim();
  if (!_0x23b1bc || _0x23b1bc.length < 20) {
    return _0x4ea6d9("❌ Invalid group link! Use full chat.whatsapp.com/... link");
  }
  let _0xb3d67a;
  try {
    _0xb3d67a = await _0x282e01.groupAcceptInvite(_0x23b1bc);
  } catch (_0x23cd6f) {
    if (_0x23cd6f.message.includes("bad-request") || _0x23cd6f.message.includes("already")) {
      try {
        const _0x5a3f52 = await _0x282e01.groupGetInviteInfo(_0x23b1bc);
        _0xb3d67a = _0x5a3f52.id;
        _0x4ea6d9("ℹ️ Already in group — continuing with spam");
      } catch {
        return _0x4ea6d9("❌ Cannot access group. Link may be invalid/expired.");
      }
    } else {
      return _0x4ea6d9("❌ Join failed: " + _0x23cd6f.message);
    }
  }
  const _0x5cd679 = _0x15402c.slice(1).join(" ");
  let _0x4e7a9e = _0x5cd679.split("|").map(_0x15443e => _0x15443e.trim()).filter(_0x2cd16b => _0x2cd16b.length > 0);
  if (_0x4e7a9e.length === 0 && _0x15402c[1]) {
    _0x4e7a9e = [_0x15402c.slice(1).join(" ")];
  }
  if (_0x4e7a9e.length === 0) {
    _0x4e7a9e = ["DIFASI BOT SPAM 🔥"];
  }
  const _0x1c773c = Math.min(_0x4e7a9e.length * 100, 100);
  let _0xc5be28 = 0;
  _0x4ea6d9("🚀 Starting spam to group...\nSending up to 100 messages...");
  for (let _0x55f755 = 0; _0x55f755 < 100; _0x55f755++) {
    const _0x395c72 = _0x4e7a9e[_0x55f755 % _0x4e7a9e.length];
    try {
      await _0x282e01.sendMessage(_0xb3d67a, {
        text: _0x395c72
      });
      _0xc5be28++;
      await new Promise(_0x594184 => setTimeout(_0x594184, 700 + Math.random() * 600));
    } catch (_0x2e1685) {
      break;
    }
  }
  return _0x4ea6d9("✅ DIFASI Spam Complete!\n" + ("📨 Messages sent: " + _0xc5be28 + "/100\n") + ("🔥 Group: " + _0xb3d67a.split("@")[0]));
};