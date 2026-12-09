'use strict';

module.exports = async _0x1ad138 => {
  const {
    sock: _0x53b411,
    jid: _0x3c0626,
    msg: _0x40c5e7,
    args: _0x57de7e,
    reply: _0x5cf016,
    react: _0x3eb18c,
    prefix: _0x355a2e,
    command: _0x2a582c
  } = _0x1ad138;
  const _0x56b863 = _0x355a2e === "none" || _0x355a2e === "" || _0x355a2e == null ? "" : _0x355a2e;
  const _0x4d735b = "" + _0x56b863 + _0x2a582c;
  const _0x1cb78d = _0x57de7e.join(" ").trim();
  if (!_0x1cb78d) {
    return _0x5cf016("⌨️ *Typing Simulation*\n\nUsage: `" + _0x4d735b + " <text>`\nExample: `" + _0x4d735b + " Hello World`");
  }
  if (_0x1cb78d.length > 40) {
    return _0x5cf016("❌ Text is too long! Maximum is 40 characters to prevent spam.");
  }
  await _0x3eb18c("⌨️");
  try {
    const _0x23bd07 = await _0x53b411.sendMessage(_0x3c0626, {
      text: "​"
    }, {
      quoted: _0x40c5e7
    });
    await _0x53b411.sendPresenceUpdate("composing", _0x3c0626);
    let _0x25cbef = "";
    for (let _0x4754f6 = 0; _0x4754f6 < _0x1cb78d.length; _0x4754f6++) {
      _0x25cbef += _0x1cb78d[_0x4754f6];
      await _0x53b411.sendMessage(_0x3c0626, {
        text: _0x25cbef,
        edit: _0x23bd07.key
      }).catch(() => {});
      await new Promise(_0x55c013 => setTimeout(_0x55c013, 120));
    }
    await _0x53b411.sendPresenceUpdate("paused", _0x3c0626);
    await _0x3eb18c("✅");
  } catch (_0x485e0d) {
    console.error("[TYPING_CMD]", _0x485e0d.message);
    await _0x53b411.sendPresenceUpdate("paused", _0x3c0626);
    await _0x3eb18c("❌");
  }
};