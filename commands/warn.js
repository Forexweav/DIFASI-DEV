const {
  isBotAdmin,
  isSenderAdmin,
  getWarnCount,
  setWarnCount,
  jidToNum
} = require("../lib/utils");
const MAX_WARNS = 3;
module.exports = async _0x5c114d => {
  const {
    reply: _0xaa8ee2,
    sock: _0x24e857,
    jid: _0x1ab23f,
    fromGroup: _0x85b967,
    sender: _0x2aad38,
    mentions: _0xd87594,
    quoted: _0x1b34ac,
    args: _0x89b32,
    isSudo: _0x18614f
  } = _0x5c114d;
  if (!_0x85b967) {
    return _0xaa8ee2("❌ This command can only be used in groups!");
  }
  const _0x4079e7 = await isSenderAdmin(_0x24e857, _0x1ab23f, _0x2aad38);
  if (!_0x18614f && !_0x4079e7) {
    return _0xaa8ee2("❌ Only admins can use this command!");
  }
  const _0x4fe625 = await isBotAdmin(_0x24e857, _0x1ab23f);
  if (!_0x4fe625) {
    return _0xaa8ee2("❌ I need to be an admin to warn members!");
  }
  let _0x37dc1f = _0xd87594?.[0] || null;
  if (!_0x37dc1f && _0x1b34ac?.sender) {
    _0x37dc1f = _0x1b34ac.sender;
  }
  if (!_0x37dc1f) {
    return _0xaa8ee2("❌ Mention or reply to someone to warn!\n_Example: .warn @user_");
  }
  if (_0x37dc1f === _0x2aad38) {
    return _0xaa8ee2("❌ You cannot warn yourself!");
  }
  const _0xf88e59 = jidToNum(_0x37dc1f);
  const _0x463b57 = _0x89b32.join(" ").replace(/@\d+/g, "").trim() || "No reason provided";
  const _0xf403f5 = getWarnCount(_0x1ab23f, _0xf88e59);
  const _0x3545c3 = _0xf403f5 + 1;
  setWarnCount(_0x1ab23f, _0xf88e59, _0x3545c3);
  if (_0x3545c3 >= MAX_WARNS) {
    setWarnCount(_0x1ab23f, _0xf88e59, 0);
    try {
      await _0x24e857.groupParticipantsUpdate(_0x1ab23f, [_0x37dc1f], "remove");
    } catch (_0x684a52) {}
    return _0xaa8ee2({
      text: "🚨 @" + _0xf88e59 + " kicked after *" + MAX_WARNS + " warnings*\n📝 _" + _0x463b57 + "_",
      mentions: [_0x37dc1f]
    });
  }
  await _0xaa8ee2({
    text: "⚠️ *Warning " + _0x3545c3 + "/" + MAX_WARNS + "* — @" + _0xf88e59 + "\n" + _0x463b57 + "_\n" + (_0x3545c3 === MAX_WARNS - 1 ? "🚨 _One more warning = kick!_" : ""),
    mentions: [_0x37dc1f]
  });
};