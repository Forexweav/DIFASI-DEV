const {
  fetchEduData
} = require("../lib/eduHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x318ead => {
  const {
    reply: _0x2677ac,
    react: _0xf9a65a,
    sock: _0x54904e,
    msg: _0x2c9904,
    jid: _0x5c2959
  } = _0x318ead;
  const _0x550a4f = config.botName || defaults.botName || "DIFASI BOT";
  await _0xf9a65a("📜");
  try {
    const _0x1efce6 = await fetchEduData("/randompoem");
    const _0x4a3500 = "📖 *" + _0x1efce6.title + "*\n" + ("✍️ " + _0x1efce6.author + "\n\n") + _0x1efce6.lines.join("\n") + ("\n\n> _Powered by " + _0x550a4f + "_");
    if (_0x4a3500.length > 3500) {
      const _0x57e2ee = Buffer.from(_0x4a3500, "utf8");
      await _0x54904e.sendMessage(_0x5c2959, {
        document: _0x57e2ee,
        fileName: "poem.txt",
        mimetype: "text/plain",
        caption: "📖 " + _0x1efce6.title + " by " + _0x1efce6.author
      }, {
        quoted: _0x2c9904
      });
    } else {
      await _0x2677ac(_0x4a3500);
    }
    await _0xf9a65a("✅");
  } catch (_0x3aeb27) {
    await _0xf9a65a("❌");
    await _0x2677ac("❌ " + _0x3aeb27.message);
  }
};