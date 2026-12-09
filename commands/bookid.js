const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5863fe => {
  const {
    args: _0x12be5d,
    reply: _0x527674,
    react: _0x3d29c0,
    sock: _0x2c15d6,
    msg: _0x56c384,
    jid: _0x4c98bf,
    prefix: _0x213053
  } = _0x5863fe;
  const _0x20c778 = _0x12be5d[0]?.trim();
  if (!_0x20c778) {
    return _0x527674("❌ Usage: " + _0x213053 + "bookid <book id>\nExample: " + _0x213053 + "bookid 2542");
  }
  const _0x4002ff = config.botName || defaults.botName || "DIFASI BOT";
  await _0x3d29c0("📖");
  try {
    const _0x571402 = await fetchEduData("/bookid", _0x20c778);
    const _0x5e3d8b = _0x571402.content?.replace(/&#39;/g, "'").replace(/&amp;/g, "&");
    if (!_0x5e3d8b) {
      throw new Error("No content found");
    }
    const _0x2d603b = Buffer.from(_0x5e3d8b, "utf8");
    await _0x2c15d6.sendMessage(_0x4c98bf, {
      document: _0x2d603b,
      fileName: "book_" + _0x20c778 + ".txt",
      mimetype: "text/plain",
      caption: "📖 Full text of book ID " + _0x20c778 + "\n> _Powered by " + _0x4002ff + "_"
    }, {
      quoted: _0x56c384
    });
    await _0x3d29c0("✅");
  } catch (_0x5234f6) {
    await _0x3d29c0("❌");
    await _0x527674("❌ " + _0x5234f6.message);
  }
};