const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5236e8 => {
  const {
    args: _0x20a743,
    reply: _0x2921d4,
    react: _0x475f82,
    prefix: _0x82e15c
  } = _0x5236e8;
  const _0x35bd90 = _0x20a743.join(" ").trim();
  if (!_0x35bd90) {
    return _0x2921d4("❌ Usage: " + _0x82e15c + "fruitinfo <fruit name>\nExample: " + _0x82e15c + "fruitinfo lemon");
  }
  const _0x14f642 = config.botName || defaults.botName || "DIFASI BOT";
  await _0x475f82("🔍");
  try {
    const _0x4b5e1b = await fetchEduData("/fruit", _0x35bd90);
    const _0x5ef76a = "🍋 *" + _0x4b5e1b.name + "*\n" + ("📚 Family: " + _0x4b5e1b.family + "\n") + ("🧬 Genus: " + _0x4b5e1b.genus + "\n") + ("📋 Order: " + _0x4b5e1b.order + "\n") + ("🔥 Calories: " + _0x4b5e1b.nutritions.calories + " kcal\n") + ("🧈 Fat: " + _0x4b5e1b.nutritions.fat + "g\n") + ("🍬 Sugar: " + _0x4b5e1b.nutritions.sugar + "g\n") + ("🍞 Carbs: " + _0x4b5e1b.nutritions.carbohydrates + "g\n") + ("💪 Protein: " + _0x4b5e1b.nutritions.protein + "g\n\n") + ("> _Powered by " + _0x14f642 + "_");
    await _0x2921d4(_0x5ef76a);
    await _0x475f82("✅");
  } catch (_0x3f46b2) {
    await _0x475f82("❌");
    await _0x2921d4("❌ " + _0x3f46b2.message);
  }
};