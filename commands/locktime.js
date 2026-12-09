module.exports = async _0x242c06 => {
  const {
    sock: _0x2574f8,
    jid: _0x1add00,
    reply: _0x18c1c1,
    args: _0x235c46,
    fromGroup: _0x35543b,
    isSudo: _0x2a482a,
    senderNum: _0x17dfa8
  } = _0x242c06;
  if (!_0x35543b) {
    return _0x18c1c1("❌ _Command Supports Use in a group!_");
  }
  const _0x30f573 = await _0x2574f8.groupMetadata(_0x1add00).catch(() => null);
  const _0x546cfa = _0x30f573?.participants?.find(_0x433e24 => _0x433e24.id.includes(_0x17dfa8))?.admin;
  if (!_0x2a482a && !_0x546cfa) {
    return _0x18c1c1("❌ _For Admins only!_");
  }
  const _0x21ea9f = parseInt(_0x235c46[0]);
  if (!_0x21ea9f || _0x21ea9f <= 0) {
    return _0x18c1c1("❌ _Provide valid minutes!_\n_Example: .locktime 10_");
  }
  try {
    await _0x2574f8.groupSettingUpdate(_0x1add00, "announcement");
    await _0x18c1c1("🔒 _Group locked for " + _0x21ea9f + " min! Only admins can send messages._");
    setTimeout(async () => {
      try {
        await _0x2574f8.groupSettingUpdate(_0x1add00, "not_announcement");
        await _0x2574f8.sendMessage(_0x1add00, {
          text: "🔓 _Lock time expired! Group unlocked — members can now send messages._"
        });
      } catch (_0x2c79be) {}
    }, _0x21ea9f * 60 * 1000);
  } catch (_0x3a9a8f) {
    await _0x18c1c1("❌ Failed: " + _0x3a9a8f.message);
  }
};