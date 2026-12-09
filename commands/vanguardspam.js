const {
  isSudo
} = require("../lib/utils");
module.exports = async _0x2f4ca3 => {
  const {
    sock: _0x4fc131,
    reply: _0x5bf250,
    args: _0x18ad9b
  } = _0x2f4ca3;
  if (!_0x2f4ca3.isSudo) {
    return _0x5bf250("❌ Only owner/sudo can use this command!");
  }
  const _0x116b8a = _0x18ad9b[0];
  if (!_0x116b8a) {
    return _0x5bf250("Usage:\n.vanguardspam <group_link> <message>          → spam 1 message 100 times\n.vanguardspam <group_link> | msg1 | msg2 | ...   → send up to 100 different messages");
  }
  const _0x46f385 = _0x116b8a.split("chat.whatsapp.com/")[1]?.trim();
  if (!_0x46f385 || _0x46f385.length < 20) {
    return _0x5bf250("❌ Invalid group link! Use full chat.whatsapp.com/... link");
  }
  let _0xd4a29f;
  try {
    _0xd4a29f = await _0x4fc131.groupAcceptInvite(_0x46f385);
  } catch (_0x47a5de) {
    if (_0x47a5de.message.includes("bad-request") || _0x47a5de.message.includes("already")) {
      try {
        const _0x55829d = await _0x4fc131.groupGetInviteInfo(_0x46f385);
        _0xd4a29f = _0x55829d.id;
        _0x5bf250("ℹ️ Already in group — continuing with spam");
      } catch {
        return _0x5bf250("❌ Cannot access group. Link may be invalid/expired.");
      }
    } else {
      return _0x5bf250("❌ Join failed: " + _0x47a5de.message);
    }
  }
  const _0x3e36ca = _0x18ad9b.slice(1).join(" ");
  let _0x21687e = _0x3e36ca.split("|").map(_0x488346 => _0x488346.trim()).filter(_0x3a5be2 => _0x3a5be2.length > 0);
  if (_0x21687e.length === 0 && _0x18ad9b[1]) {
    _0x21687e = [_0x18ad9b.slice(1).join(" ")];
  }
  if (_0x21687e.length === 0) {
    _0x21687e = ["DIFASI BOT SPAM 🔥"];
  }
  const _0x8663a6 = Math.min(_0x21687e.length * 100, 100);
  let _0x499c7b = 0;
  _0x5bf250("🚀 Starting spam to group...\nSending up to 100 messages...");
  for (let _0x2abd08 = 0; _0x2abd08 < 100; _0x2abd08++) {
    const _0x5049ed = _0x21687e[_0x2abd08 % _0x21687e.length];
    try {
      await _0x4fc131.sendMessage(_0xd4a29f, {
        text: _0x5049ed
      });
      _0x499c7b++;
      await new Promise(_0x334fd5 => setTimeout(_0x334fd5, 700 + Math.random() * 600));
    } catch (_0x2bdf86) {
      break;
    }
  }
  return _0x5bf250("✅ DIFASI Spam Complete!\n" + ("📨 Messages sent: " + _0x499c7b + "/100\n") + ("🔥 Group: " + _0xd4a29f.split("@")[0]));
};