module.exports = async _0x301894 => {
  const {
    sock: _0xe97d37,
    jid: _0x483f04,
    reply: _0x56ea37,
    args: _0x2e9402,
    fromGroup: _0x24c2ca,
    isSudo: _0x5e85e3,
    senderNum: _0x394ff4
  } = _0x301894;
  if (!_0x24c2ca) {
    return _0x56ea37("❌ _Command Supports Use in a group!_");
  }
  const _0x5ec789 = await _0xe97d37.groupMetadata(_0x483f04).catch(() => null);
  const _0x1f7819 = _0x5ec789?.participants?.find(_0xf35ae => _0xf35ae.id.includes(_0x394ff4))?.admin;
  if (!_0x5e85e3 && !_0x1f7819) {
    return _0x56ea37("❌ _For Admins only!_");
  }
  const _0x207fe4 = parseInt(_0x2e9402[0]);
  if (!_0x207fe4 || _0x207fe4 <= 0) {
    return _0x56ea37("❌ _Provide valid minutes!_\n_Example: .closetime 10_");
  }
  try {
    await _0xe97d37.groupSettingUpdate(_0x483f04, "announcement");
    await _0x56ea37("🔒 _Group closed for " + _0x207fe4 + " min! Only admins can send messages._");
    setTimeout(async () => {
      try {
        await _0xe97d37.groupSettingUpdate(_0x483f04, "not_announcement");
        await _0xe97d37.sendMessage(_0x483f04, {
          text: "🔓 _Close time expired! Group reopened — members can now send messages._"
        });
      } catch (_0x1c5e4e) {}
    }, _0x207fe4 * 60 * 1000);
  } catch (_0x479bab) {
    await _0x56ea37("❌ Failed: " + _0x479bab.message);
  }
};