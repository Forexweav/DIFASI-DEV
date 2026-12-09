const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x555bbd => {
  const {
    reply: _0x5499ce,
    args: _0x1e335d,
    isSudo: _0x31b88c
  } = _0x555bbd;
  if (!_0x31b88c) {
    return _0x5499ce("❌ Only sudo/owner can use this command!");
  }
  const _0x5d134a = _0x1e335d[0]?.toLowerCase();
  if (!_0x5d134a || !["on", "off"].includes(_0x5d134a)) {
    const _0x10c4ff = config.autoReactStatus ?? defaults.autoReactStatus;
    const _0x31db1a = (config.statusEmojis || defaults.statusEmojis).join(" ");
    return _0x5499ce("😀 *AUTO REACT STATUS*\n❌ Usage: *.autoreactstatus on/off*\n📍 *Current:* " + (_0x10c4ff ? "ON" : "OFF") + "\n😀 *Emojis:* " + _0x31db1a + "\n💡 Change emojis with *.statusemoji*\n");
  }
  config.autoReactStatus = _0x5d134a === "on";
  const _0x5b2b5e = (config.statusEmojis || defaults.statusEmojis).join(" ");
  await _0x5499ce("😀 *AUTO REACT STATUS*\n❌ Usage: *.autoreactstatus on/off*\n📍 *Current:* " + (config.autoReactStatus ? "✅ *ON* — Bot will react to statuses with: " + _0x5b2b5e + "\n" : "❌ *OFF* — Bot will not react to statuses\n") + "");
};