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
const KEY = "antivideo";
const TITLE = "🎥 ANTI VIDEO";
const REASON = "Sending videos is not allowed here";
module.exports = async _0x1bed7b => {
  const {
    reply: _0x5cfd6d,
    jid: _0x371837,
    fromGroup: _0x1a4f6b,
    args: _0x40ac89,
    isSudo: _0x2d1431,
    sock: _0x3b08fe
  } = _0x1bed7b;
  if (!_0x1a4f6b) {
    return _0x5cfd6d("❌ This command can only be used in groups!");
  }
  if (!_0x2d1431) {
    return _0x5cfd6d("❌ Only sudo/owner can use this command!");
  }
  const _0x440a66 = await isBotAdmin(_0x3b08fe, _0x371837);
  if (!_0x440a66) {
    return _0x5cfd6d("🎥 *ANTI VIDEO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x2ed07b = getGroupSettings(_0x371837);
  const _0x9b2693 = parseEnforcerArgs(_0x40ac89, _0x2ed07b, KEY);
  if (_0x9b2693.error) {
    return _0x5cfd6d("🎥 *ANTI VIDEO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x9b2693.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x2ed07b[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x2ed07b[KEY + "Action"] || "warn") + "\n_Example: .antivideo kick | .antivideo off_\n");
  }
  saveGroupSettings(_0x371837, {
    [KEY]: _0x9b2693.enabled,
    [KEY + "Action"]: _0x9b2693.action
  });
  await _0x5cfd6d("🎥 *ANTI VIDEO*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x9b2693.replyText + "\n" + (_0x9b2693.enabled ? "_Videos from non-admins will be " + actionWord(_0x9b2693.action) + "_\n" : "_Anti-video disabled_\n"));
};
module.exports.enforce = async (_0x5f3e2c, _0x153b6a, _0x43f756, _0x2f2eae) => {
  try {
    if (!(await isBotAdmin(_0x5f3e2c, _0x43f756))) {
      return;
    }
    const _0x1c87af = getGroupSettings(_0x43f756);
    if (!_0x1c87af[KEY]) {
      return;
    }
    const _0x429687 = _0x153b6a.message;
    if (!_0x429687 || !_0x429687.videoMessage) {
      return;
    }
    if (_0x429687.videoMessage.gifPlayback) {
      return;
    }
    if (_0x429687.videoMessage.viewOnce) {
      return;
    }
    if (await isSenderAdmin(_0x5f3e2c, _0x43f756, _0x2f2eae)) {
      return;
    }
    const _0x336f73 = _0x1c87af[KEY + "Action"] || "warn";
    await runEnforcement(_0x5f3e2c, _0x153b6a, _0x43f756, _0x2f2eae, _0x336f73, TITLE, REASON);
  } catch (_0x3cdb59) {}
};
function actionWord(_0x24d248) {
  if (_0x24d248 === "warn") {
    return "deleted and warned";
  } else if (_0x24d248 === "delete") {
    return "deleted silently";
  } else if (_0x24d248 === "kick") {
    return "silently kicked";
  } else if (_0x24d248 === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}