module.exports = async _0x9550ba => {
  const {
    reply: _0x2fd7bf,
    sock: _0xa70c24,
    jid: _0x5a4193,
    fromGroup: _0x28c3d6,
    args: _0xf5ed3b,
    body: _0x398e02,
    prefix: _0x34e96a
  } = _0x9550ba;
  if (!_0x28c3d6) {
    return _0x2fd7bf("❌ This command can only be used in groups!");
  }
  const _0xd6ac3a = _0x398e02.slice(_0x34e96a.length + 5).trim();
  const _0x2ce710 = _0xd6ac3a.split("|").map(_0x5d3f35 => _0x5d3f35.trim()).filter(Boolean);
  if (_0x2ce710.length < 3) {
    return _0x2fd7bf("❌ Usage: *.poll Question | Option1 | Option2 | ...*\n_Example: .poll Best fruit? | Mango | Apple | Banana_");
  }
  const _0x1b2cf9 = _0x2ce710[0];
  const _0x4a9cee = _0x2ce710.slice(1);
  if (_0x4a9cee.length < 2) {
    return _0x2fd7bf("❌ Provide at least *2 options* for the poll!");
  }
  if (_0x4a9cee.length > 12) {
    return _0x2fd7bf("❌ Maximum *12 options* allowed!");
  }
  try {
    await _0xa70c24.sendMessage(_0x5a4193, {
      poll: {
        name: _0x1b2cf9,
        values: _0x4a9cee,
        selectableCount: 1
      }
    });
  } catch (_0x2df90e) {
    await _0x2fd7bf("❌ Failed to create poll: " + _0x2df90e.message);
  }
};