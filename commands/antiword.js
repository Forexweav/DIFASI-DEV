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
const KEY = "antiword";
const TITLE = "🚫 ANTI WORD";
const REASON = "Word filtered by group rules";
const SUBCOMMANDS = new Set(["add", "remove", "rm", "list", "clear"]);
module.exports = async _0x2dba82 => {
  const {
    reply: _0x3d339e,
    jid: _0x59cc1c,
    fromGroup: _0x297b33,
    args: _0x45c367,
    isSudo: _0x4b1c94,
    sock: _0x4cc75
  } = _0x2dba82;
  if (!_0x297b33) {
    return _0x3d339e("❌ This command can only be used in groups!");
  }
  if (!_0x4b1c94) {
    return _0x3d339e("❌ Only sudo/owner can use this command!");
  }
  const _0x55e0f4 = await isBotAdmin(_0x4cc75, _0x59cc1c);
  if (!_0x55e0f4) {
    return _0x3d339e("🚫 *ANTI WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n");
  }
  const _0x390593 = getGroupSettings(_0x59cc1c);
  const _0x16705b = Array.isArray(_0x390593.antiWords) ? _0x390593.antiWords : [];
  const _0x3011d0 = (_0x45c367[0] || "").toLowerCase();
  if (_0x3011d0 === "add") {
    const _0x351abd = _0x45c367.slice(1).map(_0x24eee3 => String(_0x24eee3).trim().toLowerCase()).filter(Boolean);
    if (!_0x351abd.length) {
      return _0x3d339e("❌ Usage: `.antiword add <word>`");
    }
    const _0x2c8141 = [...new Set([..._0x16705b, ..._0x351abd])];
    saveGroupSettings(_0x59cc1c, {
      antiWords: _0x2c8141
    });
    return _0x3d339e("✅ Added *" + (_0x2c8141.length - _0x16705b.length) + "* word(s).\n📝 Total: *" + _0x2c8141.length + "*");
  }
  if (_0x3011d0 === "remove" || _0x3011d0 === "rm") {
    const _0x5166f3 = _0x45c367.slice(1).map(_0x3864fc => String(_0x3864fc).trim().toLowerCase()).filter(Boolean);
    if (!_0x5166f3.length) {
      return _0x3d339e("❌ Usage: `.antiword remove <word>`");
    }
    const _0xeb9b82 = _0x16705b.filter(_0x1b1e5a => !_0x5166f3.includes(_0x1b1e5a.toLowerCase()));
    const _0x18e0d1 = _0x16705b.length - _0xeb9b82.length;
    saveGroupSettings(_0x59cc1c, {
      antiWords: _0xeb9b82
    });
    return _0x3d339e("✅ Removed *" + _0x18e0d1 + "* word(s).\n📝 Total: *" + _0xeb9b82.length + "*");
  }
  if (_0x3011d0 === "list") {
    if (!_0x16705b.length) {
      return _0x3d339e("📭 No custom words set. Use `.antiword add <word>`");
    }
    return _0x3d339e("📝 *Anti Word List* (" + _0x16705b.length + ")\n\n" + _0x16705b.map((_0x5e6da0, _0x4063ed) => _0x4063ed + 1 + ". " + _0x5e6da0).join("\n"));
  }
  if (_0x3011d0 === "clear") {
    saveGroupSettings(_0x59cc1c, {
      antiWords: []
    });
    return _0x3d339e("✅ Cleared all anti words.");
  }
  const _0x5b595f = parseEnforcerArgs(_0x45c367, _0x390593, KEY);
  if (_0x5b595f.error) {
    return _0x3d339e("🚫 *ANTI WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5b595f.replyText + "\n*Actions:* warn, delete, remove, kick\n📍 *Current:* " + (_0x390593[KEY] ? "ON ✅" : "OFF ❌") + "\n⚙️ *Action:* " + (_0x390593[KEY + "Action"] || "warn") + "\n📝 *Words:* " + _0x16705b.length + "\n💡 Use `.antiword add/remove/list/clear`\n_Example: .antiword kick | .antiword off_");
  }
  saveGroupSettings(_0x59cc1c, {
    [KEY]: _0x5b595f.enabled,
    [KEY + "Action"]: _0x5b595f.action
  });
  await _0x3d339e("🚫 *ANTI WORD*\n❌ *I need to be an admin first!*\n_Make me an admin before enabling_\n" + _0x5b595f.replyText + "\n" + (_0x5b595f.enabled ? "_Custom words will be filtered (" + _0x5b595f.action + ")_\n" : "_Anti-word disabled_\n") + "" + _0x16705b.length);
};
module.exports.enforce = async (_0x231b40, _0x122d02, _0x3ae1b1, _0x4a2e4b) => {
  try {
    if (!(await isBotAdmin(_0x231b40, _0x3ae1b1))) {
      return;
    }
    const _0x12b2a9 = getGroupSettings(_0x3ae1b1);
    if (!_0x12b2a9[KEY]) {
      return;
    }
    const _0x325756 = Array.isArray(_0x12b2a9.antiWords) ? _0x12b2a9.antiWords : [];
    if (!_0x325756.length) {
      return;
    }
    const _0x2f8229 = _0x122d02.message;
    if (!_0x2f8229) {
      return;
    }
    const _0x277eb3 = _0x2f8229.conversation || _0x2f8229.extendedTextMessage && _0x2f8229.extendedTextMessage.text || _0x2f8229.imageMessage && _0x2f8229.imageMessage.caption || _0x2f8229.videoMessage && _0x2f8229.videoMessage.caption || _0x2f8229.documentMessage && _0x2f8229.documentMessage.caption || "";
    if (!_0x277eb3) {
      return;
    }
    const _0x5c48ac = buildRegex(_0x325756);
    if (!_0x5c48ac) {
      return;
    }
    if (!_0x5c48ac.test(_0x277eb3)) {
      return;
    }
    if (await isSenderAdmin(_0x231b40, _0x3ae1b1, _0x4a2e4b)) {
      return;
    }
    const _0x124551 = _0x12b2a9[KEY + "Action"] || "warn";
    await runEnforcement(_0x231b40, _0x122d02, _0x3ae1b1, _0x4a2e4b, _0x124551, TITLE, REASON);
  } catch (_0x2ab461) {}
};
function escapeRegex(_0x24efab) {
  return String(_0x24efab).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function buildRegex(_0xf16bf1) {
  const _0x5dc15b = _0xf16bf1.map(_0x2ecf42 => String(_0x2ecf42).trim()).filter(_0x4e2cb4 => _0x4e2cb4.length > 0).map(escapeRegex);
  if (!_0x5dc15b.length) {
    return null;
  }
  return new RegExp("\\b(" + _0x5dc15b.join("|") + ")\\b", "i");
}