const {
  isSenderAdmin,
  getWarns,
  saveWarns
} = require("../lib/utils");
module.exports = async _0x47c4ff => {
  const {
    sock: _0x37abe9,
    reply: _0x5ab102,
    jid: _0x3412b2,
    fromGroup: _0x3bd4ae,
    sender: _0xa0ff9b,
    isSudo: _0x5eacda,
    prefix: _0x270eea,
    command: _0x543c06
  } = _0x47c4ff;
  const _0x4487d7 = _0x270eea === "none" || _0x270eea === "" || _0x270eea == null ? "" : _0x270eea;
  const _0x37cb25 = "" + _0x4487d7 + _0x543c06;
  if (!_0x3bd4ae) {
    return _0x5ab102("❌ This command can only be used in groups!");
  }
  const _0x1986f3 = await isSenderAdmin(_0x37abe9, _0x3412b2, _0xa0ff9b);
  if (!_0x5eacda && !_0x1986f3) {
    return _0x5ab102("❌ Only admins can use this command!");
  }
  const _0x14ec4c = getWarns(_0x3412b2);
  const _0x10da25 = Object.keys(_0x14ec4c).length;
  if (_0x10da25 === 0) {
    return _0x5ab102("✨ There are no warnings to clear in this group.");
  }
  const _0xd624e0 = saveWarns(_0x3412b2, {});
  if (!_0xd624e0) {
    return _0x5ab102("❌ Failed to clear the warnings database. Check file permissions.");
  }
  return _0x5ab102("✅ Cleared warnings for *" + _0x10da25 + "* user" + (_0x10da25 > 1 ? "s" : "") + ".\n_The group is now on a clean slate._");
};