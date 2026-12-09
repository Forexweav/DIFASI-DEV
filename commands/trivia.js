const axios = require("axios");
const activeGames = new Map();
module.exports = async _0x37d2f1 => {
  const {
    sock: _0xf39c6e,
    jid: _0x368ecb,
    msg: _0x402807,
    args: _0x39221c,
    reply: _0x59b01f
  } = _0x37d2f1;
  const _0x23a004 = _0x39221c[0]?.toLowerCase();
  const _0x1779b0 = _0x39221c[1]?.toUpperCase();
  if (!_0x23a004 || _0x23a004 === "start") {
    if (activeGames.has(_0x368ecb)) {
      return _0x59b01f("❌ A trivia game is already running in this chat!");
    }
    try {
      const _0x26158e = await axios.get("https://opentdb.com/api.php?amount=1&type=multiple");
      const _0x51dba1 = _0x26158e.data.results[0];
      const _0x1ad79c = [..._0x51dba1.incorrect_answers, _0x51dba1.correct_answer];
      for (let _0x328a82 = _0x1ad79c.length - 1; _0x328a82 > 0; _0x328a82--) {
        const _0x4bad75 = Math.floor(Math.random() * (_0x328a82 + 1));
        [_0x1ad79c[_0x328a82], _0x1ad79c[_0x4bad75]] = [_0x1ad79c[_0x4bad75], _0x1ad79c[_0x328a82]];
      }
      const _0xd7fcaa = {
        question: _0x51dba1.question,
        correctAnswer: _0x51dba1.correct_answer,
        options: _0x1ad79c,
        answerMap: {},
        startTime: Date.now()
      };
      const _0x14ec66 = ["A", "B", "C", "D"];
      _0x1ad79c.forEach((_0x4b53ba, _0x514b1b) => {
        _0xd7fcaa.answerMap[_0x14ec66[_0x514b1b]] = _0x4b53ba;
      });
      activeGames.set(_0x368ecb, _0xd7fcaa);
      let _0x225ccb = "🧠 *TRIVIA TIME!*\n\n";
      _0x225ccb += "❓ " + _0xd7fcaa.question + "\n\n";
      _0x14ec66.forEach(_0x2e77c5 => {
        _0x225ccb += "*" + _0x2e77c5 + "* " + _0xd7fcaa.answerMap[_0x2e77c5] + "\n";
      });
      _0x225ccb += "\n_You have 30 seconds to answer_\n";
      _0x225ccb += "Reply with: .trivia A / B / C / D";
      await _0xf39c6e.sendMessage(_0x368ecb, {
        text: _0x225ccb
      }, {
        quoted: _0x402807
      });
      setTimeout(async () => {
        if (!activeGames.has(_0x368ecb)) {
          return;
        }
        const _0x14513a = activeGames.get(_0x368ecb);
        await _0xf39c6e.sendMessage(_0x368ecb, {
          text: "⏰ *TIME UP!*\n\nThe correct answer was:\n" + ("*" + _0x14513a.correctAnswer + "*")
        });
        activeGames.delete(_0x368ecb);
      }, 30000);
    } catch (_0x114d6f) {
      console.error(_0x114d6f);
      await _0x59b01f("❌ Failed to fetch trivia question. Try again later.");
    }
    return;
  }
  if (["a", "b", "c", "d"].includes(_0x23a004)) {
    const _0x561dc6 = activeGames.get(_0x368ecb);
    if (!_0x561dc6) {
      return _0x59b01f("❌ No active trivia game in this chat!");
    }
    const _0x5a402a = _0x23a004.toUpperCase();
    const _0x1d24b1 = Object.keys(_0x561dc6.answerMap).find(_0x3c75e5 => _0x561dc6.answerMap[_0x3c75e5] === _0x561dc6.correctAnswer);
    if (_0x5a402a === _0x1d24b1) {
      await _0x59b01f("✅ *Correct!* The answer is **" + _0x561dc6.correctAnswer + "**");
    } else {
      await _0x59b01f("❌ Wrong! The correct answer was **" + _0x561dc6.correctAnswer + "**");
    }
    activeGames.delete(_0x368ecb);
    return;
  }
  await _0x59b01f("🧠 *TRIVIA*\n\n• .trivia → Start new trivia question\n• .trivia A / B / C / D → Answer the question\n\n_Answer within 30 seconds or it will auto-reveal_");
};