const {
  isActive,
  getAllParticipantsRanked,
  cleanNum
} = require("../lib/activeHelper");
module.exports = async _0xee5d40 => {
  const {
    reply: _0x37e8fa,
    sock: _0x18b2ee,
    jid: _0x3ee985,
    fromGroup: _0x13641c
  } = _0xee5d40;
  if (!_0x13641c) {
    return _0x37e8fa("❌ This command can only be used in groups!");
  }
  if (!isActive(_0x3ee985)) {
    return _0x37e8fa("⏸️ *Active counter is OFF*\nUse `.active on` to enable tracking first.");
  }
  const _0x41f0d9 = await getAllParticipantsRanked(_0x18b2ee, _0x3ee985);
  if (_0x41f0d9.length === 0) {
    return _0x37e8fa("📊 No data yet. Messages will be counted from now on!");
  }
  let _0x12b680 = "\n📊 *ACTIVE USERS*\n" + _0x3ee985.split("@")[0] + "\n\n";
  const _0x5cdb32 = [];
  _0x41f0d9.forEach((_0x45380c, _0x4af31a) => {
    const _0x5b6737 = _0x4af31a + 1;
    const _0x3015c8 = _0x45380c.inactive ? "⚪" : "🔹";
    const _0x5c63b4 = _0x45380c.count || 0;
    const _0x9d2ac6 = cleanNum(_0x45380c.num);
    _0x5cdb32.push(_0x45380c.jid);
    _0x12b680 += _0x5b6737 + ". " + _0x3015c8 + " @" + _0x9d2ac6 + " 💬" + _0x5c63b4 + " msgs\n";
  });
  await _0x37e8fa({
    text: _0x12b680,
    mentions: _0x5cdb32
  });
};