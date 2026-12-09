const {
  getBlacklist,
  addToBlacklist,
  removeFromBlacklist,
  clearBlacklist
} = require("../lib/anticallhelper");
const {
  resolveTarget
} = require("../lib/resolveTarget");
module.exports = async _0x5bebfc => {
  const {
    reply: _0x324679,
    args: _0x33154f,
    isSudo: _0x2d8fe2,
    sock: _0x7efba3,
    msg: _0x10b6d6,
    jid: _0x3d601d,
    quoted: _0x2dfb05
  } = _0x5bebfc;
  if (!_0x2d8fe2) {
    return _0x324679("❌ *ACCESS DENIED*");
  }
  const _0x3aaa5c = (_0x33154f[0] || "").toLowerCase();
  if (_0x3aaa5c === "list" || _0x3aaa5c === "show") {
    const _0x537a94 = getBlacklist();
    if (!_0x537a94.length) {
      return _0x324679("⚫ *BLACKLIST*\n_Empty._");
    }
    const _0x3edfca = _0x537a94.map((_0x405b1e, _0x49a46a) => _0x49a46a + 1 + ". " + _0x405b1e.display + (_0x405b1e.lid ? "  (lid " + _0x405b1e.lid + ")" : "")).join("\n");
    return _0x324679("⚫ *BLACKLIST* (" + _0x537a94.length + ")\n\n" + _0x3edfca);
  }
  if (_0x3aaa5c === "clear" || _0x3aaa5c === "reset") {
    return _0x324679(clearBlacklist() ? "✅ Blacklist cleared." : "❌ Failed.");
  }
  if (_0x3aaa5c === "add" || _0x3aaa5c === "a") {
    const _0x14c22b = await resolveTarget(_0x33154f.slice(1), _0x2dfb05, _0x10b6d6, _0x7efba3, _0x3d601d);
    if (!_0x14c22b.num && !_0x14c22b.jid) {
      return _0x324679("❌ Could not resolve target.\nReply to a message or type a number.");
    }
    const _0x36c34c = (_0x14c22b.jid || "").endsWith("@lid");
    const _0x9dae31 = {
      num: _0x14c22b.num || null,
      lid: _0x36c34c ? _0x14c22b.jid.split("@")[0].replace(/[^0-9]/g, "") : null,
      display: _0x14c22b.num || (_0x14c22b.jid ? _0x14c22b.jid.split("@")[0] : null)
    };
    const _0x1243bf = addToBlacklist(_0x9dae31);
    if (!_0x1243bf.ok) {
      return _0x324679("❌ " + _0x1243bf.error);
    }
    return _0x324679("✅ Added *" + _0x9dae31.display + "* to blacklist.\n_Action for these:_ use *.anticall blacklistmode* (current: msg).");
  }
  if (_0x3aaa5c === "remove" || _0x3aaa5c === "rm" || _0x3aaa5c === "del") {
    const _0x49d9eb = await resolveTarget(_0x33154f.slice(1), _0x2dfb05, _0x10b6d6, _0x7efba3, _0x3d601d);
    if (!_0x49d9eb.num && !_0x49d9eb.jid) {
      return _0x324679("❌ Could not resolve target.");
    }
    const _0x24c91e = (_0x49d9eb.jid || "").endsWith("@lid");
    const _0x188257 = {
      num: _0x49d9eb.num || null,
      lid: _0x24c91e ? _0x49d9eb.jid.split("@")[0].replace(/[^0-9]/g, "") : null
    };
    const _0x4a5c60 = removeFromBlacklist(_0x188257);
    if (!_0x4a5c60.ok) {
      return _0x324679("❌ " + _0x4a5c60.error);
    }
    return _0x324679("✅ Removed from blacklist.");
  }
  return _0x324679("❌ *BLACKLIST*\n• *.anticall blacklist add 256...*\n• *.anticall blacklist remove 256...*\n• *.anticall blacklist list*\n• *.anticall blacklist clear*");
};