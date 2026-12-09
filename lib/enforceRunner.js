'use strict';

const {
  jidToNum,
  getWarnCount,
  setWarnCount
} = require("./utils");
const VALID_ACTIONS = new Set(["warn", "delete", "remove", "kick"]);
async function runEnforcement(_0x22f5b3, _0x5190df, _0x3b1020, _0x450372, _0x127e02, _0x3d795c, _0x159ee1) {
  if (!VALID_ACTIONS.has(_0x127e02)) {
    _0x127e02 = "warn";
  }
  const _0x3e61a1 = jidToNum(_0x450372);
  try {
    await _0x22f5b3.sendMessage(_0x3b1020, {
      delete: _0x5190df.key
    });
  } catch (_0x5ad4da) {}
  if (_0x127e02 === "delete") {
    return;
  }
  if (_0x127e02 === "kick") {
    try {
      await _0x22f5b3.groupParticipantsUpdate(_0x3b1020, [_0x450372], "remove");
    } catch (_0x29865e) {}
    return;
  }
  if (_0x127e02 === "warn") {
    const _0x5810d2 = getWarnCount(_0x3b1020, _0x3e61a1) + 1;
    setWarnCount(_0x3b1020, _0x3e61a1, _0x5810d2);
    if (_0x5810d2 >= 3) {
      try {
        await _0x22f5b3.groupParticipantsUpdate(_0x3b1020, [_0x450372], "remove");
        await _0x22f5b3.sendMessage(_0x3b1020, {
          text: "🚨 @" + _0x3e61a1 + " removed after *3 warnings!*\n" + _0x3d795c + "\n_" + _0x159ee1 + "_",
          mentions: [_0x450372]
        });
      } catch (_0xbe502b) {}
    } else {
      try {
        await _0x22f5b3.sendMessage(_0x3b1020, {
          text: "⚠️ @" + _0x3e61a1 + " — " + _0x159ee1 + "\n" + _0x3d795c + "\n🔢 *Warning " + _0x5810d2 + "/3*",
          mentions: [_0x450372]
        });
      } catch (_0x133213) {}
    }
    return;
  }
  if (_0x127e02 === "remove") {
    try {
      await _0x22f5b3.groupParticipantsUpdate(_0x3b1020, [_0x450372], "remove");
      await _0x22f5b3.sendMessage(_0x3b1020, {
        text: "🚫 @" + _0x3e61a1 + " was removed.\n" + _0x3d795c + "\n_" + _0x159ee1 + "_",
        mentions: [_0x450372]
      });
    } catch (_0x2082e6) {}
  }
}
module.exports = {
  runEnforcement: runEnforcement,
  VALID_ACTIONS: VALID_ACTIONS
};