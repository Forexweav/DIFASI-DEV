const {
  jidToNum
} = require("../lib/utils");
const activeGames = new Map();
const renderBoard = _0x49ecec => {
  const _0x467916 = {
    X: "❌",
    O: "⭕",
    null: "⬜"
  };
  return [_0x467916[_0x49ecec[0]] + _0x467916[_0x49ecec[1]] + _0x467916[_0x49ecec[2]], _0x467916[_0x49ecec[3]] + _0x467916[_0x49ecec[4]] + _0x467916[_0x49ecec[5]], _0x467916[_0x49ecec[6]] + _0x467916[_0x49ecec[7]] + _0x467916[_0x49ecec[8]]].join("\n");
};
const checkWinner = _0x47da55 => {
  const _0x53c3e4 = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  for (const [_0xd3595, _0x596431, _0x115024] of _0x53c3e4) {
    if (_0x47da55[_0xd3595] && _0x47da55[_0xd3595] === _0x47da55[_0x596431] && _0x47da55[_0xd3595] === _0x47da55[_0x115024]) {
      return _0x47da55[_0xd3595];
    }
  }
  if (_0x47da55.every(_0x2d8364 => _0x2d8364 !== null)) {
    return "draw";
  }
  return null;
};
module.exports = async _0x2083de => {
  const {
    reply: _0x48c5bd,
    jid: _0x18df32,
    sender: _0x1c3a66,
    mentions: _0x12ef59,
    quoted: _0x4551a0
  } = _0x2083de;
  let _0x509a12 = _0x12ef59?.[0] || null;
  if (!_0x509a12 && _0x4551a0?.sender) {
    _0x509a12 = _0x4551a0.sender;
  }
  if (!_0x509a12) {
    return _0x48c5bd("❌ Mention someone to challenge!\n_Example: .tictactoe @user_");
  }
  if (_0x509a12 === _0x1c3a66) {
    return _0x48c5bd("❌ You cannot play against yourself!");
  }
  if (activeGames.has(_0x18df32)) {
    return _0x48c5bd("❌ A game is already active in this chat!\nFinish it first or wait.");
  }
  const _0x35c03c = {
    board: Array(9).fill(null),
    players: {
      X: _0x1c3a66,
      O: _0x509a12
    },
    currentTurn: _0x1c3a66,
    symbol: {
      [_0x1c3a66]: "X",
      [_0x509a12]: "O"
    }
  };
  activeGames.set(_0x18df32, _0x35c03c);
  const _0x17ece8 = jidToNum(_0x1c3a66);
  const _0x46e20c = jidToNum(_0x509a12);
  await _0x48c5bd({
    text: "┃ ❌ @" + _0x17ece8 + "\n┃    vs\n┃ ⭕ @" + _0x46e20c + "\n┃\n┃ " + renderBoard(_0x35c03c.board).split("\n").join("\n┃ ") + "\n┃\n┃ 🎯 *Positions:*\n┃ 1️⃣2️⃣3️⃣\n┃ 4️⃣5️⃣6️⃣\n┃ 7️⃣8️⃣9️⃣\n┃\n┃ ▶️ @" + _0x17ece8 + "'s turn (❌)\n┃ 💬 Use *.move <1-9>* to play!\n╰───────────────━⊷",
    mentions: [_0x1c3a66, _0x509a12]
  });
};
module.exports.activeGames = activeGames;
module.exports.renderBoard = renderBoard;
module.exports.checkWinner = checkWinner;