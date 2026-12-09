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
const KEY = "antidocument";
const TITLE = "📄 ANTI DOCUMENT";
const REASON = "Sending documents is not allowed here";
module.exports = async _0x484b00 => {
  const {
    reply: _0x55469e,
    jid: _0x1d1f87,
    fromGroup: _0x130bdd,
    args: _0x437781,
    isSudo: _0x214f96,
    sock: _0x5434d0
  } = _0x484b00;
  if (!_0x130bdd) {
    return _0x55469e("❌ This command can only be used in groups!");
  }
  if (!_0x214f96) {
    return _0x55469e("❌ Only sudo/owner can use this command!");
  }
  const _0x1ae360 = await isBotAdmin(_0x5434d0, _0x1d1f87);
  if (!_0x1ae360) {
    return _0x55469e("📄 *ANTI DOCUMENT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x316508 = getGroupSettings(_0x1d1f87);
  const _0x5f2325 = parseEnforcerArgs(_0x437781, _0x316508, KEY);
  if (_0x5f2325.error) {
    return _0x55469e("📄 *ANTI DOCUMENT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5f2325.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x316508[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x316508[KEY + "Action"] || "warn") + "\n_Example: .antidocument kick | .antidocument off_\n");
  }
  saveGroupSettings(_0x1d1f87, {
    [KEY]: _0x5f2325.enabled,
    [KEY + "Action"]: _0x5f2325.action
  });
  await _0x55469e("📄 *ANTI DOCUMENT*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5f2325.replyText + "\n" + (_0x5f2325.enabled ? "_Documents from non-admins will be " + actionWord(_0x5f2325.action) + "_\n" : "_Anti-document disabled_\n"));
};
module.exports.enforce = async (_0x2fcd5f, _0x25e57b, _0x5aaa0c, _0x327046) => {
  try {
    if (!(await isBotAdmin(_0x2fcd5f, _0x5aaa0c))) {
      return;
    }
    const _0x369247 = getGroupSettings(_0x5aaa0c);
    if (!_0x369247[KEY]) {
      return;
    }
    const _0x8c094c = _0x25e57b.message;
    if (!_0x8c094c || !_0x8c094c.documentMessage) {
      return;
    }
    if (await isSenderAdmin(_0x2fcd5f, _0x5aaa0c, _0x327046)) {
      return;
    }
    const _0x40a5a3 = _0x369247[KEY + "Action"] || "warn";
    await runEnforcement(_0x2fcd5f, _0x25e57b, _0x5aaa0c, _0x327046, _0x40a5a3, TITLE, REASON);
  } catch (_0xa22bb) {}
};
function actionWord(_0x55d2f4) {
  if (_0x55d2f4 === "warn") {
    return "deleted and warned";
  } else if (_0x55d2f4 === "delete") {
    return "deleted silently";
  } else if (_0x55d2f4 === "kick") {
    return "silently kicked";
  } else if (_0x55d2f4 === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}