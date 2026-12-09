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
const KEY = "antigif";
const TITLE = "🎞️ ANTI GIF";
const REASON = "GIFs are not allowed here";
module.exports = async _0x20cd6e => {
  const {
    reply: _0x3de79c,
    jid: _0x3368f9,
    fromGroup: _0x4cf093,
    args: _0x31a8c4,
    isSudo: _0x2bf84a,
    sock: _0x442551
  } = _0x20cd6e;
  if (!_0x4cf093) {
    return _0x3de79c("❌ This command can only be used in groups!");
  }
  if (!_0x2bf84a) {
    return _0x3de79c("❌ Only sudo/owner can use this command!");
  }
  const _0x39f394 = await isBotAdmin(_0x442551, _0x3368f9);
  if (!_0x39f394) {
    return _0x3de79c("🎞️ *ANTI GIF*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x261087 = getGroupSettings(_0x3368f9);
  const _0x9eb2ea = parseEnforcerArgs(_0x31a8c4, _0x261087, KEY);
  if (_0x9eb2ea.error) {
    return _0x3de79c("🎞️ *ANTI GIF*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x9eb2ea.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x261087[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x261087[KEY + "Action"] || "warn") + "\n_Example: .antigif kick | .antigif off_\n");
  }
  saveGroupSettings(_0x3368f9, {
    [KEY]: _0x9eb2ea.enabled,
    [KEY + "Action"]: _0x9eb2ea.action
  });
  await _0x3de79c("🎞️ *ANTI GIF*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x9eb2ea.replyText + "\n" + (_0x9eb2ea.enabled ? "_GIFs from non-admins will be " + actionWord(_0x9eb2ea.action) + "_\n" : "_Anti-GIF disabled_\n"));
};
module.exports.enforce = async (_0x4deef5, _0x5ba0ae, _0x350589, _0xb579ad) => {
  try {
    if (!(await isBotAdmin(_0x4deef5, _0x350589))) {
      return;
    }
    const _0x438264 = getGroupSettings(_0x350589);
    if (!_0x438264[KEY]) {
      return;
    }
    const _0x215be = _0x5ba0ae.message;
    if (!_0x215be || !_0x215be.videoMessage) {
      return;
    }
    if (_0x215be.videoMessage.gifPlayback !== true) {
      return;
    }
    if (await isSenderAdmin(_0x4deef5, _0x350589, _0xb579ad)) {
      return;
    }
    const _0xe583ac = _0x438264[KEY + "Action"] || "warn";
    await runEnforcement(_0x4deef5, _0x5ba0ae, _0x350589, _0xb579ad, _0xe583ac, TITLE, REASON);
  } catch (_0x524b65) {}
};
function actionWord(_0x1639a1) {
  if (_0x1639a1 === "warn") {
    return "deleted and warned";
  } else if (_0x1639a1 === "delete") {
    return "deleted silently";
  } else if (_0x1639a1 === "kick") {
    return "silently kicked";
  } else if (_0x1639a1 === "remove") {
    return "deleted and user removed";
  } else {
    return "deleted and warned";
  }
}