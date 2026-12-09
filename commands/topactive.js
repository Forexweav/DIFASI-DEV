const {
  isActive,
  getTopActive,
  cleanNum
} = require("../lib/activeHelper");
const MEDALS = ["🥇", "🥈", "🥉", "🏅", "🎖️"];
module.exports = async _0x5b91f8 => {
  const {
    reply: _0x5b81fe,
    jid: _0x1505d1,
    fromGroup: _0x85ce7f
  } = _0x5b91f8;
  if (!_0x85ce7f) {
    return _0x5b81fe("❌ This command can only be used in groups!");
  }
  if (!isActive(_0x1505d1)) {
    return _0x5b81fe("⏸️ *Active counter is OFF*\nUse `.active on` to enable tracking first.");
  }
  const _0x51961a = getTopActive(_0x1505d1, 5);
  if (_0x51961a.length === 0) {
    return _0x5b81fe("📊 No data yet. Messages will be counted from now on!");
  }
  let _0x16a843 = "╭───────────────━⊷\n┃ 🏆 *TOP ACTIVE MEMBERS*\n╰───────────────━⊷\n\n";
  const _0x863473 = [];
  _0x51961a.forEach((_0x4fce4a, _0xb02e87) => {
    const _0x1c4d53 = MEDALS[_0xb02e87] || "🏅";
    const _0x4dc64b = cleanNum(_0x4fce4a.num);
    _0x863473.push(_0x4fce4a.jid);
    _0x16a843 += _0x1c4d53 + " @" + _0x4dc64b + " — 💬" + _0x4fce4a.count + " msgs\n";
  });
  await _0x5b81fe({
    text: _0x16a843,
    mentions: _0x863473
  });
};