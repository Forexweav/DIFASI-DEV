const FONT_MAPS = require("./fonts.json");
module.exports = async (_0x42429d, _0x399df8) => {
  const {
    sock: _0x162c4b,
    jid: _0x4065ba,
    msg: _0x19b189,
    reply: _0x3f6a26,
    prefix: _0x183cdb,
    args: _0x596c93
  } = _0x42429d;
  const _0x49a05e = FONT_MAPS[_0x399df8];
  if (!_0x49a05e) {
    return _0x3f6a26("❌Error: Font *" + _0x399df8 + "* not found.");
  }
  const _0x160ff6 = "The Quick Brown Fox Jumps Over The Lazy Dog 1234567890 Times";
  const _0x1f0157 = (_0x28ace9, _0x4bee6c) => {
    return [..._0x28ace9].map(_0x595423 => _0x4bee6c[_0x595423] || _0x595423).join("");
  };
  if (!_0x596c93.length || _0x596c93.join("").trim() === "") {
    const _0x43e97a = _0x1f0157(_0x160ff6, _0x49a05e);
    return await _0x162c4b.sendMessage(_0x4065ba, {
      text: "🎨 *" + _0x399df8.toUpperCase() + " Font*\n\n" + ("Usage: " + _0x183cdb + _0x399df8 + " <text>\n\n") + ("Sample:\n" + _0x43e97a),
      __noFont: true
    }, {
      quoted: _0x19b189
    });
  }
  const _0x42b7bf = _0x596c93.join(" ");
  const _0x3ce996 = _0x1f0157(_0x42b7bf, _0x49a05e);
  await _0x162c4b.sendMessage(_0x4065ba, {
    text: _0x3ce996,
    __noFont: true
  }, {
    quoted: _0x19b189
  });
};