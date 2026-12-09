const {
  getWhitelist,
  addToWhitelist,
  removeFromWhitelist,
  clearWhitelist
} = require("../lib/anticallhelper");
const {
  resolveTarget
} = require("../lib/resolveTarget");
module.exports = async _0x28abed => {
  const {
    reply: _0x5dced5,
    args: _0x2fd757,
    isSudo: _0x3ad031,
    sock: _0x4441f2,
    msg: _0x2f55ed,
    jid: _0x3a3d5b,
    quoted: _0x4f3f2e
  } = _0x28abed;
  if (!_0x3ad031) {
    return _0x5dced5("❌ *ACCESS DENIED*");
  }
  const _0x263f40 = (_0x2fd757[0] || "").toLowerCase();
  if (_0x263f40 === "list" || _0x263f40 === "show") {
    const _0x2ef288 = getWhitelist();
    if (!_0x2ef288.length) {
      return _0x5dced5("⚪ *WHITELIST*\n_Empty._");
    }
    const _0xb7374c = _0x2ef288.map((_0x2458a5, _0x3d0abf) => _0x3d0abf + 1 + ". " + _0x2458a5.display + (_0x2458a5.lid ? "  (lid " + _0x2458a5.lid + ")" : "")).join("\n");
    return _0x5dced5("⚪ *WHITELIST* (" + _0x2ef288.length + ")\n\n" + _0xb7374c);
  }
  if (_0x263f40 === "clear" || _0x263f40 === "reset") {
    return _0x5dced5(clearWhitelist() ? "✅ Whitelist cleared." : "❌ Failed.");
  }
  if (_0x263f40 === "add" || _0x263f40 === "a") {
    const _0x58e7c0 = await resolveTarget(_0x2fd757.slice(1), _0x4f3f2e, _0x2f55ed, _0x4441f2, _0x3a3d5b);
    if (!_0x58e7c0.num && !_0x58e7c0.jid) {
      return _0x5dced5("❌ Could not resolve target.\nReply to a message or type a number.");
    }
    const _0x56e879 = (_0x58e7c0.jid || "").endsWith("@lid");
    const _0x2cd25e = {
      num: _0x58e7c0.num || null,
      lid: _0x56e879 ? _0x58e7c0.jid.split("@")[0].replace(/[^0-9]/g, "") : null,
      display: _0x58e7c0.num || (_0x58e7c0.jid ? _0x58e7c0.jid.split("@")[0] : null)
    };
    const _0x1dee43 = addToWhitelist(_0x2cd25e);
    if (!_0x1dee43.ok) {
      return _0x5dced5("❌ " + _0x1dee43.error);
    }
    return _0x5dced5("✅ Added *" + _0x2cd25e.display + "* to whitelist.");
  }
  if (_0x263f40 === "remove" || _0x263f40 === "rm" || _0x263f40 === "del") {
    const _0x226bc4 = await resolveTarget(_0x2fd757.slice(1), _0x4f3f2e, _0x2f55ed, _0x4441f2, _0x3a3d5b);
    if (!_0x226bc4.num && !_0x226bc4.jid) {
      return _0x5dced5("❌ Could not resolve target.");
    }
    const _0x3d56d4 = (_0x226bc4.jid || "").endsWith("@lid");
    const _0x422232 = {
      num: _0x226bc4.num || null,
      lid: _0x3d56d4 ? _0x226bc4.jid.split("@")[0].replace(/[^0-9]/g, "") : null
    };
    const _0x3238f8 = removeFromWhitelist(_0x422232);
    if (!_0x3238f8.ok) {
      return _0x5dced5("❌ " + _0x3238f8.error);
    }
    return _0x5dced5("✅ Removed from whitelist.");
  }
  return _0x5dced5("❌ *WHITELIST*\n• *.anticall whitelist add 256...*\n• *.anticall whitelist remove 256...*\n• *.anticall whitelist list*\n• *.anticall whitelist clear*");
};