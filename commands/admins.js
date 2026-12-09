const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x5f23e3 => {
  const {
    reply: _0x11a1c7,
    sock: _0x501876,
    jid: _0x406e59,
    fromGroup: _0x2c59d3,
    msg: _0x273114
  } = _0x5f23e3;
  if (!_0x2c59d3) {
    return _0x11a1c7("❌ This command can only be used in groups!");
  }
  try {
    const _0x4b91be = await _0x501876.groupMetadata(_0x406e59);
    const _0x2847f0 = _0x4b91be.participants.filter(_0x1b27f4 => _0x1b27f4.admin === "admin" || _0x1b27f4.admin === "superadmin");
    if (!_0x2847f0.length) {
      return _0x11a1c7("❌ No admins found in this group!");
    }
    const _0x436248 = config.botName || defaults.botName || "DIFASI BOT";
    const _0x5b93a3 = _0x2847f0.map(_0xcdd510 => _0xcdd510.id);
    const _0x215d37 = _0x2847f0.map(_0x5dbcec => {
      const _0xf95fbc = _0x5dbcec.id.split("@")[0];
      const _0x49c34a = _0x5dbcec.admin === "superadmin" ? "👑 Owner" : "⭐ Admin";
      return "" + _0x49c34a + ": @" + _0xf95fbc;
    }).join("\n");
    const _0x2bf398 = "⭐ *GROUP ADMINS*\n📛 *Group:* " + _0x4b91be.subject + "\n⭐ *Total Admins:* " + _0x2847f0.length + "\n" + _0x215d37 + "\n> *_" + _0x436248 + "_*";
    await _0x501876.sendMessage(_0x406e59, {
      text: _0x2bf398,
      mentions: _0x5b93a3
    }, {
      quoted: _0x273114
    });
  } catch (_0xc49377) {
    await _0x11a1c7("❌ Failed to fetch admins: " + _0xc49377.message);
  }
};