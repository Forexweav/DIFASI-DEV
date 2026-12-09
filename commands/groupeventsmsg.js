const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x304dc7 => {
  const {
    reply: _0x469746,
    args: _0x32eb01,
    isSudo: _0x2ed428,
    prefix: _0x232588,
    command: _0xb857f7
  } = _0x304dc7;
  if (!_0x2ed428) {
    return _0x469746("❌ Owner/Sudo only!");
  }
  const _0x5f14d0 = _0x232588 === "none" || _0x232588 === "" ? "" : _0x232588;
  const _0x30f0be = "" + _0x5f14d0 + _0xb857f7;
  const _0x16a834 = (_0x32eb01[0] || "").toLowerCase();
  const _0x2d2df9 = (_0x32eb01[1] || "").toLowerCase();
  const _0x2cb405 = _0x32eb01.slice(2).join(" ");
  if (_0x16a834 === "reset") {
    const _0x1b1643 = config.groupeventsmsg || {
      ...defaults.groupeventsmsg
    };
    if (_0x2d2df9 === "promote") {
      _0x1b1643.promote = defaults.groupeventsmsg.promote;
      config.groupeventsmsg = _0x1b1643;
      return _0x469746("✅ Promote message reset to default.");
    }
    if (_0x2d2df9 === "demote") {
      _0x1b1643.demote = defaults.groupeventsmsg.demote;
      config.groupeventsmsg = _0x1b1643;
      return _0x469746("✅ Demote message reset to default.");
    }
    config.groupeventsmsg = defaults.groupeventsmsg;
    return _0x469746("✅ All promote/demote messages reset to default.");
  }
  if (_0x16a834 === "set") {
    if (!["promote", "demote"].includes(_0x2d2df9) || !_0x2cb405) {
      return _0x469746("⚙️ *SET EVENT MESSAGE*\n\n" + ("Usage: `" + _0x30f0be + " set promote <text>`\n") + ("Usage: `" + _0x30f0be + " set demote <text>`"));
    }
    const _0xde0c5d = config.groupeventsmsg || {
      ...defaults.groupeventsmsg
    };
    _0xde0c5d[_0x2d2df9] = _0x2cb405;
    config.groupeventsmsg = _0xde0c5d;
    return _0x469746("✅ *" + _0x2d2df9.toUpperCase() + " MESSAGE UPDATED*\n\n" + ("📝 *Preview:*\n_" + _0x2cb405 + "_"));
  }
  const _0x20b6b3 = config.groupeventsmsg || {
    ...defaults.groupeventsmsg
  };
  return _0x469746("⚙️ *PROMOTE / DEMOTE MESSAGES*\n\n*Commands:*\n" + ("• `" + _0x30f0be + " set promote <text>`\n") + ("• `" + _0x30f0be + " set demote <text>`\n") + ("• `" + _0x30f0be + " reset` (resets both)\n") + ("• `" + _0x30f0be + " reset promote`\n") + ("• `" + _0x30f0be + " reset demote`\n\n") + "📝 *Current Promoter Message:*\n_" + _0x20b6b3.promote + "_\n\n📝 *Current Demoter Message:*\n_💡 *Placeholders:*\n`{target}` `{promoter}` `{demoter}` `{group}`" + _0x20b6b3.demote + "_\n\n📝 *Current Demoter Message:*\n_💡 *Placeholders:*\n`{target}` `{promoter}` `{demoter}` `{group}`");
};