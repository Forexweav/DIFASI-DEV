const {
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
const {
  isActive,
  setActive
} = require("../lib/activeHelper");
module.exports = async _0xf8ecfc => {
  const {
    reply: _0x63b09b,
    sock: _0x45efe7,
    jid: _0x557c93,
    fromGroup: _0x5a31c5,
    sender: _0x1bcbcf,
    args: _0x4ad05b,
    isSudo: _0x84e648
  } = _0xf8ecfc;
  if (!_0x5a31c5) {
    return _0x63b09b("❌ This command can only be used in groups!");
  }
  const _0x4c465b = await isSenderAdmin(_0x45efe7, _0x557c93, _0x1bcbcf);
  const _0x5bc485 = _0x84e648 || _0x4c465b;
  const _0x438378 = (_0x4ad05b[0] || "").toLowerCase();
  if (!_0x438378 || _0x438378 === "status") {
    const _0x2ac54f = isActive(_0x557c93);
    const _0x12a8c5 = _0x2ac54f ? "✅ *Active counter is ON*\n📊 Counting messages..." : "⏸️ *Active counter is OFF*\n💤 Not saving message data";
    return _0x63b09b(_0x12a8c5);
  }
  if (_0x438378 === "on") {
    if (!_0x5bc485) {
      return _0x63b09b("❌ Only admins can enable this!");
    }
    const _0x2bafb7 = await isBotAdmin(_0x45efe7, _0x557c93);
    if (!_0x2bafb7) {
      return _0x63b09b("❌ I need to be an admin to track activity!");
    }
    setActive(_0x557c93, true);
    return _0x63b09b("✅ *Active counter enabled!*\n📊 I will now track message activity in this group.");
  }
  if (_0x438378 === "off") {
    if (!_0x84e648 && !_0x4c465b) {
      return _0x63b09b("❌ Only admins can disable this!");
    }
    setActive(_0x557c93, false);
    return _0x63b09b("⏸️ *Active counter disabled!*\n🗑️ All message data has been cleared.");
  }
  return _0x63b09b("❓ Usage: `.active on` | `.active off` | `.active status`");
};