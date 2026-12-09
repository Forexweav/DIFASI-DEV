module.exports = async _0x515ca3 => {
  const {
    sock: _0x217579,
    jid: _0x1e6418,
    msg: _0x20baea,
    reply: _0x4a376b,
    isSudo: _0x55b60c
  } = _0x515ca3;
  if (!_0x55b60c) {
    return _0x4a376b("❌ Only owner/sudo can use this command!");
  }
  try {
    const _0xee5bfe = await _0x217579.groupFetchAllParticipating();
    const _0x9a1403 = Object.entries(_0xee5bfe || {});
    if (!_0x9a1403.length) {
      return _0x4a376b("❌ Bot is not in any groups.");
    }
    const _0x4df77b = _0x9a1403.map(([_0x14ee9e, _0x544063], _0x54eaa6) => {
      const _0x1bedca = _0x544063?.subject || "Unknown Group";
      return [_0x54eaa6 + 1 + ". 🍒" + _0x1bedca, "🫐" + _0x14ee9e].join("\n");
    });
    const _0x50aa55 = "✅Jabber IDs Scan Complete ❇️\n\n";
    const _0xc3295a = "\n\n> _DIFASI BOT is On Fire🔥_";
    const _0x3af9fe = 3500;
    const _0x320e68 = [];
    let _0x4cb479 = _0x50aa55;
    for (const _0x4b5733 of _0x4df77b) {
      const _0x391059 = _0x4cb479 + _0x4b5733 + "\n\n";
      if (_0x391059.length + _0xc3295a.length > _0x3af9fe) {
        _0x320e68.push(_0x4cb479.trimEnd());
        _0x4cb479 = _0x50aa55 + _0x4b5733 + "\n\n";
      } else {
        _0x4cb479 = _0x391059;
      }
    }
    _0x320e68.push(_0x4cb479.trimEnd() + _0xc3295a);
    for (let _0xd4f791 = 0; _0xd4f791 < _0x320e68.length; _0xd4f791++) {
      await _0x217579.sendMessage(_0x1e6418, {
        text: _0x320e68[_0xd4f791]
      }, {
        quoted: _0x20baea
      });
    }
  } catch (_0x52bd17) {
    console.error("[ALLJID ERROR]", _0x52bd17);
    return _0x4a376b("❌ Failed to fetch group list: " + _0x52bd17.message);
  }
};