const {
  isSudo
} = require("../lib/utils");
module.exports = async _0x56c14c => {
  const {
    sock: _0x43dbdd,
    reply: _0xdf580d,
    args: _0x3b1cd4
  } = _0x56c14c;
  if (!_0x56c14c.isSudo) {
    return _0xdf580d("❌ Only owner/sudo can use this command!");
  }
  const _0x1a0f2b = _0x3b1cd4[0];
  if (!_0x1a0f2b) {
    return _0xdf580d("Usage:\n.vanguardspam3 <group_link> <count> <message>\n\nExamples:\n.vanguardspam3 https://chat.whatsapp.com/ABC123 50 DIFASI 🔥\n.vanguardspam3 https://chat.whatsapp.com/ABC123 100 Test spam");
  }
  const _0xe0499 = _0x1a0f2b.split("chat.whatsapp.com/")[1]?.trim();
  if (!_0xe0499 || _0xe0499.length < 20) {
    return _0xdf580d("❌ Invalid group link! Use full chat.whatsapp.com/... link");
  }
  let _0x5a4d87 = parseInt(_0x3b1cd4[1]) || 100;
  _0x5a4d87 = Math.min(Math.max(_0x5a4d87, 1), 199);
  let _0x55e310 = _0x3b1cd4.slice(2).join(" ") || "DIFASI BOT SPAM 🔥";
  try {
    let _0x590014;
    try {
      _0x590014 = await _0x43dbdd.groupAcceptInvite(_0xe0499);
    } catch (_0x241f51) {
      if (_0x241f51.message.includes("bad-request") || _0x241f51.message.includes("already")) {
        try {
          const _0x6ba0da = await _0x43dbdd.groupGetInviteInfo(_0xe0499);
          _0x590014 = _0x6ba0da.id;
          _0xdf580d("ℹ️ Already member — skipping join step");
        } catch {
          return _0xdf580d("❌ Cannot access group. Link expired or invalid.");
        }
      } else {
        throw _0x241f51;
      }
    }
    _0xdf580d("🚀 Starting spam → " + _0x5a4d87 + " messages...");
    let _0xef103 = 0;
    for (let _0x45eaed = 0; _0x45eaed < _0x5a4d87; _0x45eaed++) {
      try {
        await _0x43dbdd.sendMessage(_0x590014, {
          text: _0x55e310
        });
        _0xef103++;
        await new Promise(_0x3d1efc => setTimeout(_0x3d1efc, 180 + Math.random() * 120));
      } catch (_0x3082e6) {
        break;
      }
    }
    return _0xdf580d("✅ Done!\n" + ("Sent: " + _0xef103 + "/" + _0x5a4d87 + " messages\n") + ("Group: " + _0x590014.split("@")[0]));
  } catch (_0x559f0c) {
    return _0xdf580d("❌ Failed: " + (_0x559f0c.message || "Unknown error"));
  }
};