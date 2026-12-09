const activePranks = new Map();
module.exports = async _0x5d6cbb => {
  const {
    reply: _0xd588b5,
    sock: _0x1c3d47,
    args: _0x79b582,
    isSudo: _0x37aa34
  } = _0x5d6cbb;
  if (!_0x37aa34) {
    return _0xd588b5("❌ Only sudo/owner can use this command!");
  }
  const _0x12b6c8 = _0x79b582[0]?.toLowerCase();
  let _0x1f8fd8 = _0x79b582[1];
  let _0x4b10f4 = parseInt(_0x79b582[2]);
  if (!_0x12b6c8 || !_0x1f8fd8 || !_0x4b10f4) {
    return _0xd588b5("Usage: *.prank* <text/voice> <number or group> <seconds>\n\nExamples:\n*.prank* text 256700123456 60\n*.prank* voice 256700000000 30\n*.prank* text @g.us 45\n\nSeconds limit: 5 - 360");
  }
  if (_0x4b10f4 < 5 || _0x4b10f4 > 360) {
    return _0xd588b5("❌ Seconds must be between 5 and 360!");
  }
  _0x1f8fd8 = _0x1f8fd8.replace(/[^0-9@]/g, "");
  if (!_0x1f8fd8.includes("@")) {
    _0x1f8fd8 += "@s.whatsapp.net";
  }
  const _0x1d80bf = _0x12b6c8 === "voice" ? "recording" : "composing";
  const _0x5136f8 = _0x12b6c8 === "voice" ? "🎙️ Recording" : "⌨️ Typing";
  try {
    await _0x1c3d47.sendPresenceUpdate(_0x1d80bf, _0x1f8fd8);
    const _0x3987ca = setTimeout(async () => {
      try {
        await _0x1c3d47.sendPresenceUpdate("paused", _0x1f8fd8);
      } catch {}
      activePranks.delete(_0x1f8fd8);
    }, _0x4b10f4 * 1000);
    activePranks.set(_0x1f8fd8, {
      timeout: _0x3987ca,
      type: _0x1d80bf
    });
    await _0xd588b5("😂 *Prank Started!*\n" + _0x5136f8 + " for *" + _0x4b10f4 + " seconds*\nTarget: `" + _0x1f8fd8 + "`");
  } catch (_0x391236) {
    await _0xd588b5("❌ Failed to start prank. Make sure the number/group is valid.");
  }
};