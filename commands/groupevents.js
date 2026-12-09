const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x28d1cc => {
  const {
    reply: _0x405473,
    args: _0x5533f4,
    isSudo: _0x2e2a54,
    prefix: _0x4891cd,
    command: _0x3edeb9
  } = _0x28d1cc;
  if (!_0x2e2a54) {
    return _0x405473("❌ Owner/Sudo only!");
  }
  const _0x59fb03 = _0x4891cd === "none" || _0x4891cd === "" ? "" : _0x4891cd;
  const _0x5a871c = "" + _0x59fb03 + _0x3edeb9;
  const _0x109de8 = _0x5533f4[0]?.toLowerCase();
  if (!_0x109de8 || !["on", "off", "always"].includes(_0x109de8)) {
    const _0x1ac58c = config.groupevents || defaults.groupevents || "on";
    return _0x405473("⚙️ *PROMOTE/DEMOTE EVENTS*\n" + ("📍 *Current:* " + _0x1ac58c.toUpperCase() + "\n\n") + "*Options:*\n" + ("• `" + _0x5a871c + " on` — Normal (Only sends if bot is admin)\n") + ("• `" + _0x5a871c + " off` — Silences promote/demote banners\n") + ("• `" + _0x5a871c + " always` — Sends even if bot is not admin\n\n") + ("💬 Customize text: `" + _0x59fb03 + "groupeventsmsg`"));
  }
  config.groupevents = _0x109de8;
  return _0x405473("✅ *PROMOTE/DEMOTE EVENTS UPDATED*\n" + ("State set to: *" + _0x109de8.toUpperCase() + "*"));
};