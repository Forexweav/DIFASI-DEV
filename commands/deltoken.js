const path = require("path");
const fs = require("fs");
module.exports = async _0x255996 => {
  const {
    reply: _0x5b32a3,
    args: _0x1d896a,
    isMaster: _0x5c688a,
    isOwner: _0x4ac7e2,
    manager: _0x5938bf
  } = _0x255996;
  if (!_0x5c688a) {
    return _0x5b32a3("❌ Command Restricted To Master bot only.");
  }
  if (!_0x4ac7e2) {
    return _0x5b32a3("❌ Command Restricted To Master owner only.");
  }
  const _0x3bb0d0 = (_0x1d896a[0] || "").trim();
  if (!_0x3bb0d0) {
    return _0x5b32a3("❌ Usage: `.deltoken <masked-token>`\n_Example:_ `.deltoken vg_a1b2c***9f1`\n\nGet tokens from `.listtokens`.");
  }
  const _0x3e09b1 = require("../functions/tokenStore");
  const _0x115d9f = _0x3e09b1.listTokens();
  let _0x439921 = _0x115d9f.find(_0x2992d8 => _0x2992d8.token === _0x3bb0d0);
  if (!_0x439921) {
    const _0x280d83 = _0x3bb0d0.match(/^(.+?)\*\*\*(.+)$/);
    if (_0x280d83) {
      const _0x131b81 = _0x280d83[1];
      const _0x2f3bb8 = _0x280d83[2];
      const _0x446490 = _0x115d9f.filter(_0x577484 => _0x577484.token.startsWith(_0x131b81) && _0x577484.token.endsWith(_0x2f3bb8));
      if (_0x446490.length > 1) {
        return _0x5b32a3("⚠️ Multiple tokens match that mask. Be more specific.");
      }
      if (_0x446490.length === 1) {
        _0x439921 = _0x446490[0];
      }
    }
  }
  if (!_0x439921) {
    return _0x5b32a3("❌ Token not found on this panel.\n_Run_ `.listtokens` _to see valid tokens._");
  }
  let _0x440652 = false;
  const _0x288314 = _0x5938bf.bots.get(_0x439921.botId);
  if (_0x288314) {
    try {
      await _0x5938bf.stopBot(_0x439921.botId);
      _0x440652 = true;
    } catch (_0x862ee4) {}
  }
  const _0x57d146 = path.join(_0x5938bf.sessionsDir, _0x439921.botId);
  if (fs.existsSync(_0x57d146)) {
    try {
      fs.rmSync(_0x57d146, {
        recursive: true,
        force: true
      });
    } catch (_0x580f37) {}
  }
  const _0x12aa07 = _0x3e09b1.deleteToken(_0x439921.token);
  if (!_0x12aa07) {
    return _0x5b32a3("❌ Failed to delete token from store.");
  }
  return _0x5b32a3("✅ Token removed\n" + ("🔑 " + _0x439921.masked + "\n") + ("🤖 Bot: " + _0x439921.botId + "\n") + (_0x440652 ? "⏹️ Bot stopped and session folder wiped." : "ℹ️ Bot was not running."));
};