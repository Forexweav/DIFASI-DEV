'use strict';

const {
  saveGroupSettings,
  getGroupSettings,
  isBotAdmin,
  isSenderAdmin
} = require("../lib/utils");
const {
  parseEnforcerArgs
} = require("../functions/enforce");
const {
  runEnforcement
} = require("../lib/enforceRunner");
const KEY = "antilocation";
const TITLE = "📍 ANTI LOCATION";
const REASON = "Sharing locations is not allowed here";
module.exports = async _0x558d6e => {
  const {
    reply: _0x282f58,
    jid: _0xa16c86,
    fromGroup: _0xdc1fb0,
    args: _0x76b4cd,
    isSudo: _0x260344,
    sock: _0x39785c
  } = _0x558d6e;
  if (!_0xdc1fb0) {
    return _0x282f58("❌ This command can only be used in groups!");
  }
  if (!_0x260344) {
    return _0x282f58("❌ Only sudo/owner can use this command!");
  }
  const _0x5dc681 = await isBotAdmin(_0x39785c, _0xa16c86);
  if (!_0x5dc681) {
    return _0x282f58("📍 *ANTI LOCATION*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x548044 = getGroupSettings(_0xa16c86);
  const _0x23588b = parseEnforcerArgs(_0x76b4cd, _0x548044, KEY);
  if (_0x23588b.error) {
    return _0x282f58("📍 *ANTI LOCATION*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x23588b.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x548044[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x548044[KEY + "Action"] || "warn") + "\n_Example: .antilocation kick | .antilocation off_\n");
  }
  saveGroupSettings(_0xa16c86, {
    [KEY]: _0x23588b.enabled,
    [KEY + "Action"]: _0x23588b.action
  });
  await _0x282f58("📍 *ANTI LOCATION*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x23588b.replyText + "\n" + (_0x23588b.enabled ? "_Locations from non-admins will be " + actionWord(_0x23588b.action) + "_\n" : "_Anti-location disabled_\n"));
};
module.exports.enforce = async (_0x3dd325, _0x299500, _0x2606b4, _0x1572fb) => {
  try {
    if (!(await isBotAdmin(_0x3dd325, _0x2606b4))) {
      return;
    }
    const _0x44aa82 = getGroupSettings(_0x2606b4);
    if (!_0x44aa82[KEY]) {
      return;
    }
    const _0x4ff15f = _0x299500.message;
    if (!_0x4ff15f) {
      return;
    }
    if (!_0x4ff15f.locationMessage && !_0x4ff15f.liveLocationMessage) {
      return;
    }
    if (await isSenderAdmin(_0x3dd325, _0x2606b4, _0x1572fb)) {
      return;
    }
    const _0x1fb638 = _0x44aa82[KEY + "Action"] || "warn";
    await runEnforcement(_0x3dd325, _0x299500, _0x2606b4, _0x1572fb, _0x1fb638, TITLE, REASON);
  } catch (_0x4bd5a1) {}
};
function actionWord(_0x22d2c0) {
  if (_0x22d2c0 === "warn") {
    return "deleted and warned";
  } else if (_0x22d2c0 === "delete") {
    return "deleted silently";
  } else if (_0x22d2c0 === "kick") {
    return "silently kicked";
  } else if (_0x22d2c0 === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}