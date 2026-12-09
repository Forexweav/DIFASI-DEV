const {
  randItem,
  jidToNum
} = require("../lib/utils");
const choices = ["rock", "paper", "scissors"];
const emojis = {
  rock: "🪨",
  paper: "📄",
  scissors: "✂️"
};
const getResult = (_0x2a1042, _0x3840b0) => {
  if (_0x2a1042 === _0x3840b0) {
    return "draw";
  }
  if (_0x2a1042 === "rock" && _0x3840b0 === "scissors" || _0x2a1042 === "paper" && _0x3840b0 === "rock" || _0x2a1042 === "scissors" && _0x3840b0 === "paper") {
    return "win";
  }
  return "lose";
};
module.exports = async _0x25e37b => {
  const {
    reply: _0x22bf6c,
    args: _0x5539a3,
    sender: _0x3de64d
  } = _0x25e37b;
  const _0x42b59d = _0x5539a3[0]?.toLowerCase();
  if (!_0x42b59d || !choices.includes(_0x42b59d)) {
    return _0x22bf6c("❌ Choose one: *rock*, *paper*, or *scissors*\n_Example: .rps rock_");
  }
  const _0x1eac4f = randItem(choices);
  const _0x390b94 = getResult(_0x42b59d, _0x1eac4f);
  const _0x2108e5 = jidToNum(_0x3de64d);
  let _0x169b20 = "";
  let _0x1d1ba4 = "";
  if (_0x390b94 === "win") {
    _0x169b20 = "🎉 *You Win!* Congrats @" + _0x2108e5 + "!";
    _0x1d1ba4 = "🏆";
  } else if (_0x390b94 === "lose") {
    _0x169b20 = "😈 *Bot Wins!* Better luck next time @" + _0x2108e5 + "!";
    _0x1d1ba4 = "🤖";
  } else {
    _0x169b20 = "🤝 *It's a Draw!* Try again @" + _0x2108e5 + "!";
    _0x1d1ba4 = "⚖️";
  }
  await _0x22bf6c({
    text: "" + _0x1d1ba4 + " *ROCK PAPER SCISSORS*\n╰───────────────━⊷\n╭───────────────━⊷\n┃ ┃ 👤 *You:*  " + emojis[_0x42b59d] + " " + _0x42b59d.toUpperCase() + "\n┃ 🤖 *Bot:*  " + emojis[_0x1eac4f] + " " + _0x1eac4f.toUpperCase() + "\n┃\n┃ " + _0x169b20 + "\n╰───────────────━⊷",
    mentions: [_0x3de64d]
  });
};