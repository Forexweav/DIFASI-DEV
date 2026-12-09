module.exports = async _0x119a2d => {
  const {
    reply: _0x165967,
    isMaster: _0xa3bbe2,
    isOwner: _0x2ccd72
  } = _0x119a2d;
  if (!_0xa3bbe2) {
    return _0x165967("❌ Command Restricted To Master bot only.");
  }
  if (!_0x2ccd72) {
    return _0x165967("❌ Command Restricted To Master owner only.");
  }
  const _0x4d7a42 = require("../functions/tokenStore");
  const _0x2abc67 = _0x4d7a42.listTokens();
  if (!_0x2abc67.length) {
    return _0x165967("🔑 *Tokens on this panel*\n\n_No tokens registered yet._\n\nCreate bots with `.connect <phone>` and tokens will appear here.");
  }
  const _0x2f5e9a = _0x2abc67.map((_0x347edd, _0x2a3243) => {
    const _0x39614f = _0x347edd.status === "LIVE" ? "🟢" : "🔴";
    const _0x2c8737 = _0x347edd.phone ? "+" + _0x347edd.phone : "—";
    return _0x2a3243 + 1 + ". " + _0x39614f + " `" + _0x347edd.masked + "`\n    🤖 " + _0x347edd.botId + "  •  " + _0x2c8737;
  });
  return _0x165967("🔑 *Tokens on this panel* (" + _0x2abc67.length + ")\n\n" + _0x2f5e9a.join("\n") + "\n\n_Use_ `.deltoken <masked>` _to remove one._");
};