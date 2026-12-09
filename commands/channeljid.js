module.exports = async _0x4aa2c3 => {
  const {
    sock: _0x56e75a,
    reply: _0x1eb0ab,
    args: _0x283b4c,
    isSudo: _0x3f00aa
  } = _0x4aa2c3;
  if (!_0x3f00aa) {
    return _0x1eb0ab("❌Command Restricted to Owner/sudo only!");
  }
  const _0x3a56f8 = _0x283b4c[0];
  if (!_0x3a56f8) {
    return _0x1eb0ab("❌ _Usage: .channeljid <channel link>_");
  }
  try {
    const _0x583212 = _0x3a56f8.split("whatsapp.com/channel/")[1]?.trim();
    if (!_0x583212) {
      return _0x1eb0ab("❌ Invalid channel link!");
    }
    const _0x3703a5 = await _0x56e75a.newsletterMetadata("invite", _0x583212);
    await _0x1eb0ab("📢 *Channel JID*\n`" + _0x3703a5.id + "`\n_" + (_0x3703a5.name || "Unknown") + "_");
  } catch (_0x4dcc91) {
    await _0x1eb0ab("❌ Failed to fetch : " + _0x4dcc91.message);
  }
};