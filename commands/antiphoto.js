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
const KEY = "antiphoto";
const TITLE = "📷 ANTI PHOTO";
const REASON = "Sending photos is not allowed here";
module.exports = async _0x968b86 => {
  const {
    reply: _0x55cd8d,
    jid: _0x210160,
    fromGroup: _0x1ad506,
    args: _0x31c5f8,
    isSudo: _0x2db3c3,
    sock: _0x4fdf66
  } = _0x968b86;
  if (!_0x1ad506) {
    return _0x55cd8d("❌ This command can only be used in groups!");
  }
  if (!_0x2db3c3) {
    return _0x55cd8d("❌ Only sudo/owner can use this command!");
  }
  const _0x5cd965 = await isBotAdmin(_0x4fdf66, _0x210160);
  if (!_0x5cd965) {
    return _0x55cd8d("📷 *ANTI PHOTO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x1ebfe5 = getGroupSettings(_0x210160);
  const _0x8ca1e7 = parseEnforcerArgs(_0x31c5f8, _0x1ebfe5, KEY);
  if (_0x8ca1e7.error) {
    return _0x55cd8d("📷 *ANTI PHOTO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x8ca1e7.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x1ebfe5[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x1ebfe5[KEY + "Action"] || "warn") + "\n_Example: .antiphoto kick | .antiphoto off_\n");
  }
  saveGroupSettings(_0x210160, {
    [KEY]: _0x8ca1e7.enabled,
    [KEY + "Action"]: _0x8ca1e7.action
  });
  await _0x55cd8d("📷 *ANTI PHOTO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x8ca1e7.replyText + "\n" + (_0x8ca1e7.enabled ? "_Photos from non-admins will be " + actionWord(_0x8ca1e7.action) + "_\n" : "_Anti-photo disabled_\n"));
};
module.exports.enforce = async (_0x41a37d, _0x16642f, _0x7a14bd, _0x121fb5) => {
  try {
    if (!(await isBotAdmin(_0x41a37d, _0x7a14bd))) {
      return;
    }
    const _0x16b708 = getGroupSettings(_0x7a14bd);
    if (!_0x16b708[KEY]) {
      return;
    }
    const _0x36d2dc = _0x16642f.message;
    if (!_0x36d2dc || !_0x36d2dc.imageMessage) {
      return;
    }
    if (_0x36d2dc.imageMessage.viewOnce) {
      return;
    }
    if (await isSenderAdmin(_0x41a37d, _0x7a14bd, _0x121fb5)) {
      return;
    }
    const _0x17ab2c = _0x16b708[KEY + "Action"] || "warn";
    await runEnforcement(_0x41a37d, _0x16642f, _0x7a14bd, _0x121fb5, _0x17ab2c, TITLE, REASON);
  } catch (_0x411ac0) {}
};
function actionWord(_0x1a7b05) {
  if (_0x1a7b05 === "warn") {
    return "deleted and warned";
  } else if (_0x1a7b05 === "delete") {
    return "deleted silently";
  } else if (_0x1a7b05 === "kick") {
    return "silently kicked";
  } else if (_0x1a7b05 === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}