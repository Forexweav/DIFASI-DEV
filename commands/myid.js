module.exports = async _0x2b1b9c => {
  const {
    reply: _0x55e26a,
    sender: _0x1ae99a
  } = _0x2b1b9c;
  let _0x5f5a28 = null;
  if (_0x1ae99a.includes("@s.whatsapp.net")) {
    _0x5f5a28 = _0x1ae99a.split("@")[0];
  } else if (_0x1ae99a.includes("@lid")) {}
  const _0x405001 = "🤖 *Your ID*\n" + ("🆔 JID: " + _0x1ae99a) + (_0x5f5a28 ? "\n📱 Phone: +" + _0x5f5a28 : "");
  return _0x55e26a(_0x405001);
};