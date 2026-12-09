'use strict';

module.exports = async _0x3873fb => {
  const {
    sock: _0x3d8491,
    jid: _0x2aa057,
    msg: _0x2cf5d1,
    args: _0x4de9b2,
    reply: _0x20e364,
    react: _0x5c51ea,
    prefix: _0xb94b89,
    command: _0x267322
  } = _0x3873fb;
  const _0x5deef8 = _0xb94b89 === "none" || _0xb94b89 === "" || _0xb94b89 == null ? "" : _0xb94b89;
  const _0x1572f1 = "" + _0x5deef8 + _0x267322;
  const _0x188504 = _0x4de9b2.join(" ").trim();
  if (!_0x188504) {
    return _0x20e364("⌨️ *Slow Typing Simulation*\n\nUsage: `" + _0x1572f1 + " <text>`\nExample: `" + _0x1572f1 + " Hello World`");
  }
  if (_0x188504.length > 40) {
    return _0x20e364("❌ Text is too long! Maximum is 40 characters to prevent spam.");
  }
  await _0x5c51ea("🐢");
  try {
    const _0x313b7b = await _0x3d8491.sendMessage(_0x2aa057, {
      text: "​"
    }, {
      quoted: _0x2cf5d1
    });
    await _0x3d8491.sendPresenceUpdate("composing", _0x2aa057);
    let _0x467220 = "";
    for (let _0xc1b0e3 = 0; _0xc1b0e3 < _0x188504.length; _0xc1b0e3++) {
      _0x467220 += _0x188504[_0xc1b0e3];
      await _0x3d8491.sendMessage(_0x2aa057, {
        text: _0x467220,
        edit: _0x313b7b.key
      }).catch(() => {});
      await new Promise(_0x30fe82 => setTimeout(_0x30fe82, 800));
    }
    await _0x3d8491.sendPresenceUpdate("paused", _0x2aa057);
    await _0x5c51ea("✅");
  } catch (_0x1e78be) {
    console.error("[SLOWTYPING_CMD]", _0x1e78be.message);
    await _0x3d8491.sendPresenceUpdate("paused", _0x2aa057);
    await _0x5c51ea("❌");
  }
};