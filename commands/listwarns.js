const {
  isSenderAdmin,
  getWarns
} = require("../lib/utils");
const MAX_WARNS = 3;
module.exports = async _0x4a1498 => {
  const {
    sock: _0x5d3c63,
    reply: _0x32bdda,
    jid: _0x114210,
    fromGroup: _0x3e41f0,
    sender: _0x5a85fd,
    isSudo: _0x169153,
    prefix: _0x4e840a,
    command: _0x15bee2
  } = _0x4a1498;
  const _0x1db493 = _0x4e840a === "none" || _0x4e840a === "" || _0x4e840a == null ? "" : _0x4e840a;
  const _0x795cae = "" + _0x1db493 + _0x15bee2;
  if (!_0x3e41f0) {
    return _0x32bdda("❌ This command can only be used in groups!");
  }
  const _0x22b505 = await isSenderAdmin(_0x5d3c63, _0x114210, _0x5a85fd);
  if (!_0x169153 && !_0x22b505) {
    return _0x32bdda("❌ Only admins can use this command!");
  }
  const _0x455594 = getWarns(_0x114210);
  const _0x41cfb2 = Object.keys(_0x455594);
  if (_0x41cfb2.length === 0) {
    return _0x32bdda("✨ This group has a clean slate. No warnings recorded yet.");
  }
  let _0x13ccac = [];
  for (const _0x5a8349 of _0x41cfb2) {
    const _0x1f44fd = _0x455594[_0x5a8349];
    const _0x5e27f8 = Object.values(_0x1f44fd).reduce((_0x129af3, _0x7b998d) => _0x129af3 + (_0x7b998d.count || 0), 0);
    if (_0x5e27f8 > 0) {
      const _0x30b19c = String(_0x5a8349).replace(/@.*$/, "").replace(/[^0-9]/g, "");
      _0x13ccac.push({
        userNum: _0x30b19c,
        total: _0x5e27f8
      });
    }
  }
  if (_0x13ccac.length === 0) {
    return _0x32bdda("✨ This group has a clean slate. No active warnings.");
  }
  _0x13ccac.sort((_0x301209, _0x516310) => _0x516310.total - _0x301209.total);
  let _0x35a308 = "⚠️ *ACTIVE WARNINGS*\n\n";
  const _0x2d7217 = [];
  _0x13ccac.forEach((_0x5d7a6c, _0x52e61b) => {
    const _0x28961c = _0x5d7a6c.userNum + "@lid";
    _0x2d7217.push(_0x28961c);
    const _0x5af8e7 = _0x5d7a6c.total >= MAX_WARNS - 1 ? " 🚨" : "";
    _0x35a308 += _0x52e61b + 1 + ". @" + _0x5d7a6c.userNum + " — *" + _0x5d7a6c.total + "/" + MAX_WARNS + "*" + _0x5af8e7 + "\n";
  });
  _0x35a308 += "\n_Total warned users: " + _0x13ccac.length + "_";
  return _0x32bdda({
    text: _0x35a308,
    mentions: _0x2d7217
  });
};