const logger = require("./logger");
const pureReact = async (_0x41b982, _0x5f54f3) => {
  if (!_0x5f54f3.key || _0x5f54f3.key.fromMe) {
    return;
  }
  const _0x579651 = _0x5f54f3.key.remoteJid;
  if (!_0x579651 || _0x579651 === "status@broadcast") {
    return;
  }
  try {
    await _0x41b982.sendMessage(_0x579651, {
      react: {
        text: "💙",
        key: _0x5f54f3.key
      }
    });
  } catch (_0x10be5d) {
    const _0x25c7bd = _0x10be5d?.output?.statusCode === 429 ? "Rate Limited" : _0x10be5d?.message || "Unknown";
    logger.debug("[ReactMuscle] Failed for " + _0x579651 + ": " + _0x25c7bd);
    if (_0x10be5d?.output?.statusCode === 429) {
      global.reactRateLimited = Date.now();
    }
  }
};
module.exports = {
  pureReact: pureReact
};