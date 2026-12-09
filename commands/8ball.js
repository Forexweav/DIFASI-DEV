const {
  randItem
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
const responses = [{
  text: "It is certain! 🎯",
  type: "✅"
}, {
  text: "Without a doubt! 💯",
  type: "✅"
}, {
  text: "Yes, definitely! 🔥",
  type: "✅"
}, {
  text: "You may rely on it! 👍",
  type: "✅"
}, {
  text: "As I see it, yes! 👁️",
  type: "✅"
}, {
  text: "Most likely! 😊",
  type: "✅"
}, {
  text: "Outlook good! 🌟",
  type: "✅"
}, {
  text: "Signs point to yes! ➡️",
  type: "✅"
}, {
  text: "Reply hazy, try again! 🌫️",
  type: "⚠️"
}, {
  text: "Ask again later... ⏳",
  type: "⚠️"
}, {
  text: "Better not tell you now! 🤫",
  type: "⚠️"
}, {
  text: "Cannot predict now! 🔮",
  type: "⚠️"
}, {
  text: "Concentrate and ask again! 🧘",
  type: "⚠️"
}, {
  text: "Don't count on it! ❌",
  type: "❌"
}, {
  text: "My reply is no! 🚫",
  type: "❌"
}, {
  text: "My sources say no! 📉",
  type: "❌"
}, {
  text: "Outlook not so good! 😬",
  type: "❌"
}, {
  text: "Very doubtful! 🤔",
  type: "❌"
}];
module.exports = async _0xeb0d5a => {
  const {
    reply: _0x114953,
    args: _0x1a84d5
  } = _0xeb0d5a;
  if (!_0x1a84d5.length) {
    return _0x114953("❌ Ask me a question!\n_Example: .8ball Will I be rich?_");
  }
  const _0x528c28 = config.botName || defaults.botName || "DIFASI BOT";
  const _0x126cb4 = _0x1a84d5.join(" ");
  const _0x4e5436 = randItem(responses);
  await _0x114953("🎱 *MAGIC 8 BALL*\n❓ *Question:*\n_" + _0x126cb4 + "_\n" + _0x4e5436.type + " *Answer:*\n" + _0x4e5436.text + "\n\n");
};