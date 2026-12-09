const {
  isSenderAdmin,
  getWarnCount,
  setWarnCount,
  jidToNum
} = require("../lib/utils");
module.exports = async _0x2c938e => {
  const {
    reply: _0x494852,
    sock: _0x1c2b60,
    jid: _0x392e3b,
    fromGroup: _0x22a2de,
    sender: _0x40569c,
    mentions: _0x191d88,
    quoted: _0x4c6f99,
    isSudo: _0x2b2348,
    prefix: _0x4f7013,
    command: _0x389ef9
  } = _0x2c938e;
  const _0x53b2e4 = _0x4f7013 === "none" || _0x4f7013 === "" || _0x4f7013 == null ? "" : _0x4f7013;
  const _0x1bfd6b = "" + _0x53b2e4 + _0x389ef9;
  if (!_0x22a2de) {
    return _0x494852("❌ This command can only be used in groups!");
  }
  const _0xd744e7 = await isSenderAdmin(_0x1c2b60, _0x392e3b, _0x40569c);
  if (!_0x2b2348 && !_0xd744e7) {
    return _0x494852("❌ Only admins can use this command!");
  }
  let _0x26dd20 = _0x191d88?.[0] || null;
  if (!_0x26dd20 && _0x4c6f99?.sender) {
    _0x26dd20 = _0x4c6f99.sender;
  }
  if (!_0x26dd20) {
    return _0x494852("❌ Mention or reply to someone to reset their warnings!\n_Example: " + _0x1bfd6b + " @user_");
  }
  const _0x537e9d = jidToNum(_0x26dd20);
  const _0x25dae3 = getWarnCount(_0x392e3b, _0x537e9d);
  if (_0x25dae3 === 0) {
    return _0x494852({
      text: "ℹ️ @" + _0x537e9d + " already has *0* warnings.",
      mentions: [_0x26dd20]
    });
  }
  setWarnCount(_0x392e3b, _0x537e9d, 0);
  return _0x494852({
    text: "✅ Warnings for @" + _0x537e9d + " have been reset to *0*.\n_Previous count: " + _0x25dae3 + "_",
    mentions: [_0x26dd20]
  });
};