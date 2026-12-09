const {
  jidToNum
} = require("../lib/utils");
const {
  activeGames,
  renderBoard,
  checkWinner
} = require("./tictactoe");
module.exports = async _0x2c0d2f => {
  const {
    reply: _0x3eaa9f,
    jid: _0x3c84ad,
    sender: _0x4bdbc7,
    args: _0x5cb946
  } = _0x2c0d2f;
  const _0x499955 = activeGames.get(_0x3c84ad);
  if (!_0x499955) {
    return _0x3eaa9f("❌ No active Tic Tac Toe game!\nStart one with *.tictactoe @user*");
  }
  const _0x4c79bc = _0x499955.players.X === _0x4bdbc7 || _0x499955.players.O === _0x4bdbc7;
  if (!_0x4c79bc) {
    return _0x3eaa9f("❌ You are not part of this game!");
  }
  if (_0x499955.currentTurn !== _0x4bdbc7) {
    const _0x543e17 = jidToNum(_0x499955.currentTurn);
    return _0x3eaa9f({
      text: "⏳ It's not your turn!\n🎯 Waiting for @" + _0x543e17 + " to move.",
      mentions: [_0x499955.currentTurn]
    });
  }
  const _0x2ca6b4 = parseInt(_0x5cb946[0]);
  if (isNaN(_0x2ca6b4) || _0x2ca6b4 < 1 || _0x2ca6b4 > 9) {
    return _0x3eaa9f("❌ Invalid position! Choose between *1-9*\n_Example: .move 5_");
  }
  const _0x3ee088 = _0x2ca6b4 - 1;
  if (_0x499955.board[_0x3ee088] !== null) {
    return _0x3eaa9f("❌ That position is already taken! Choose another.");
  }
  const _0x72d5c3 = _0x499955.symbol[_0x4bdbc7];
  _0x499955.board[_0x3ee088] = _0x72d5c3;
  const _0x277087 = checkWinner(_0x499955.board);
  const _0x981e58 = jidToNum(_0x4bdbc7);
  if (_0x277087 === "draw") {
    activeGames.delete(_0x3c84ad);
    return _0x3eaa9f("🤝 *IT'S A DRAW!*\n" + renderBoard(_0x499955.board).split("\n").join("\n") + "\nWell played both! 🎮\n");
  }
  if (_0x277087) {
    activeGames.delete(_0x3c84ad);
    const _0x14fed6 = _0x499955.players[_0x277087];
    const _0x46c922 = jidToNum(_0x14fed6);
    return _0x3eaa9f({
      text: "🏆 *WINNER!*\n" + renderBoard(_0x499955.board).split("\n").join("\n") + "\n🎉 @" + _0x46c922 + " wins as " + (_0x277087 === "X" ? "❌" : "⭕") + "!\nCongratulations! 🥳\n",
      mentions: [_0x14fed6]
    });
  }
  const _0x5861e9 = _0x499955.currentTurn === _0x499955.players.X ? _0x499955.players.O : _0x499955.players.X;
  _0x499955.currentTurn = _0x5861e9;
  const _0x54a1c6 = jidToNum(_0x5861e9);
  const _0x108c0e = _0x499955.symbol[_0x5861e9];
  await _0x3eaa9f({
    text: "🎮 *TIC TAC TOE*\n" + renderBoard(_0x499955.board).split("\n").join("\n") + "\n@" + _0x981e58 + " played " + (_0x72d5c3 === "X" ? "❌" : "⭕") + " at position *" + _0x2ca6b4 + "*\n▶️ @" + _0x54a1c6 + "'s turn (" + (_0x108c0e === "X" ? "❌" : "⭕") + ")\n💬 Use *.move <1-9>* to play!\n",
    mentions: [_0x4bdbc7, _0x5861e9]
  });
};