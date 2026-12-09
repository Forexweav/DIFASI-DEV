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
const KEY = "antivoicenote";
const TITLE = "🎙️ ANTI VOICE NOTE";
const REASON = "Voice notes are not allowed here";
module.exports = async _0x4a899a => {
  const {
    reply: _0x11e5f7,
    jid: _0x56f8b5,
    fromGroup: _0x351de0,
    args: _0x59f35d,
    isSudo: _0x4482d6,
    sock: _0x2caf2b
  } = _0x4a899a;
  if (!_0x351de0) {
    return _0x11e5f7("❌ This command can only be used in groups!");
  }
  if (!_0x4482d6) {
    return _0x11e5f7("❌ Only sudo/owner can use this command!");
  }
  const _0x53f553 = await isBotAdmin(_0x2caf2b, _0x56f8b5);
  if (!_0x53f553) {
    return _0x11e5f7("🎙️ *ANTI VOICE NOTE*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x3d2cdd = getGroupSettings(_0x56f8b5);
  const _0x855aca = parseEnforcerArgs(_0x59f35d, _0x3d2cdd, KEY);
  if (_0x855aca.error) {
    return _0x11e5f7("🎙️ *ANTI VOICE NOTE*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x855aca.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x3d2cdd[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x3d2cdd[KEY + "Action"] || "warn") + "\n_Example: .antivoicenote kick | .antivoicenote off_\n");
  }
  saveGroupSettings(_0x56f8b5, {
    [KEY]: _0x855aca.enabled,
    [KEY + "Action"]: _0x855aca.action
  });
  await _0x11e5f7("🎙️ *ANTI VOICE NOTE*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x855aca.replyText + "\n" + (_0x855aca.enabled ? "_Voice notes from non-admins will be " + actionWord(_0x855aca.action) + "_\n" : "_Anti-voice-note disabled_\n"));
};
module.exports.enforce = async (_0x1dcc1e, _0x26dd1a, _0x3f1e9b, _0x5ec36a) => {
  try {
    if (!(await isBotAdmin(_0x1dcc1e, _0x3f1e9b))) {
      return;
    }
    const _0xdf533d = getGroupSettings(_0x3f1e9b);
    if (!_0xdf533d[KEY]) {
      return;
    }
    const _0x1bf8f8 = _0x26dd1a.message;
    if (!_0x1bf8f8 || !_0x1bf8f8.audioMessage) {
      return;
    }
    if (_0x1bf8f8.audioMessage.ptt !== true) {
      return;
    }
    if (await isSenderAdmin(_0x1dcc1e, _0x3f1e9b, _0x5ec36a)) {
      return;
    }
    const _0x45734b = _0xdf533d[KEY + "Action"] || "warn";
    await runEnforcement(_0x1dcc1e, _0x26dd1a, _0x3f1e9b, _0x5ec36a, _0x45734b, TITLE, REASON);
  } catch (_0xbdd5e) {}
};
function actionWord(_0x409fca) {
  if (_0x409fca === "warn") {
    return "deleted and warned";
  } else if (_0x409fca === "delete") {
    return "deleted silently";
  } else if (_0x409fca === "kick") {
    return "silently kicked";
  } else if (_0x409fca === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}