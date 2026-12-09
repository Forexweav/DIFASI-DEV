const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x3ae7a2 => {
  const {
    reply: _0x2c1910,
    sock: _0x48d311,
    isSudo: _0x47a600
  } = _0x3ae7a2;
  if (!_0x47a600) {
    return _0x2c1910("❌ Only sudo/owner can use this command!");
  }
  await _0x2c1910("⏳ *Fetching block list...*");
  try {
    const _0x319639 = await _0x48d311.fetchBlocklist();
    if (!_0x319639 || _0x319639.length === 0) {
      return _0x2c1910("🚫 *BLOCKED NUMBERS*\n✅ No blocked numbers!\n📊 *Total:* ");
    }
    const _0x46d5ec = _0x319639.map((_0x59a0df, _0x505632) => {
      const _0x21a0ae = _0x59a0df.replace("@s.whatsapp.net", "");
      return "" + (_0x505632 + 1) + ". +" + _0x21a0ae;
    }).join("\n");
    await _0x2c1910("🚫 *BLOCKED NUMBERS*\n✅ No blocked numbers!\n📊 *Total:* " + _0x319639.length + " blocked\n" + _0x46d5ec + "\n");
  } catch (_0x169b83) {
    await _0x2c1910("❌ Failed to fetch block list: " + _0x169b83.message);
  }
};