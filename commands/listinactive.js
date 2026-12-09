const {
  isActive,
  getInactiveUsers,
  cleanNum
} = require("../lib/activeHelper");
module.exports = async _0x47ab86 => {
  const {
    reply: _0x2226a3,
    sock: _0x3e510f,
    jid: _0x9c197e,
    fromGroup: _0x2abe31
  } = _0x47ab86;
  if (!_0x2abe31) {
    return _0x2226a3("❌ This command can only be used in groups!");
  }
  if (!isActive(_0x9c197e)) {
    return _0x2226a3("⏸️ *Active counter is OFF*\nUse `.active on` to enable tracking first.");
  }
  const _0x1fedce = await getInactiveUsers(_0x3e510f, _0x9c197e);
  if (_0x1fedce.length === 0) {
    return _0x2226a3("✅ Everyone has sent at least one message!\n🎉 No inactive users found.");
  }
  let _0x16758a = "\n😴 *INACTIVE USERS*\n(No messages recorded)\n\n";
  const _0x3797c5 = [];
  _0x1fedce.forEach((_0xaa83a8, _0x138504) => {
    const _0x22a54d = cleanNum(_0xaa83a8.num);
    _0x3797c5.push(_0xaa83a8.jid);
    _0x16758a += _0x138504 + 1 + ". ⚪ @" + _0x22a54d + " 💬0 msgs\n";
  });
  _0x16758a += "\n_Total: " + _0x1fedce.length + " inactive members_";
  await _0x2226a3({
    text: _0x16758a,
    mentions: _0x3797c5
  });
};