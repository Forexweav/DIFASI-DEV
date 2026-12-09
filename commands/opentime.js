module.exports = async _0x3a92a2 => {
  const {
    sock: _0x325dd2,
    jid: _0x2e1d64,
    reply: _0x1a35c7,
    args: _0x39733d,
    fromGroup: _0x1e2dc8,
    isSudo: _0x974877,
    senderNum: _0x216bc7
  } = _0x3a92a2;
  if (!_0x1e2dc8) {
    return _0x1a35c7("❌ _Command supports Use in a group!_");
  }
  const _0x234191 = await _0x325dd2.groupMetadata(_0x2e1d64).catch(() => null);
  const _0x4c9954 = _0x234191?.participants?.find(_0x125146 => _0x125146.id.includes(_0x216bc7))?.admin;
  if (!_0x974877 && !_0x4c9954) {
    return _0x1a35c7("❌ _Command For Admins only!_");
  }
  const _0x39daa6 = parseInt(_0x39733d[0]);
  if (!_0x39daa6 || _0x39daa6 <= 0) {
    return _0x1a35c7("❌ _Provide valid minutes!_\n_Example: .opentime 10_");
  }
  try {
    await _0x325dd2.groupSettingUpdate(_0x2e1d64, "not_announcement");
    await _0x1a35c7("🔓 _Group opened for " + _0x39daa6 + " min! Members can now send messages._");
    setTimeout(async () => {
      try {
        await _0x325dd2.groupSettingUpdate(_0x2e1d64, "announcement");
        await _0x325dd2.sendMessage(_0x2e1d64, {
          text: "🔒 _Open time expired! Group closed — only admins can send messages._"
        });
      } catch (_0x170fba) {}
    }, _0x39daa6 * 60 * 1000);
  } catch (_0x506fe8) {
    await _0x1a35c7("❌ Failed: " + _0x506fe8.message);
  }
};