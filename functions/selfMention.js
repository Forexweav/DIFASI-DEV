let BOT_LID = null;
async function getBotLid(_0x1759e7) {
  if (BOT_LID) {
    return BOT_LID;
  }
  let _0x267808 = _0x1759e7.user?.lid;
  if (!_0x267808) {
    try {
      const _0x1dfca7 = _0x1759e7.user?.id?.split(":")[0] + "@s.whatsapp.net";
      _0x267808 = await _0x1759e7.signalRepository.lidMapping.getLIDForPN(_0x1dfca7);
    } catch {}
  }
  if (_0x267808) {
    BOT_LID = String(_0x267808).includes("@") ? String(_0x267808) : String(_0x267808).split("@")[0] + "@lid";
  }
  return BOT_LID;
}
module.exports = async (_0x392ee4, _0x10e01d, _0x1c21ab, _0x5ae4bc) => {
  if (!_0x392ee4?.endsWith("@g.us")) {
    return _0x10e01d;
  }
  if (_0x5ae4bc && _0x5ae4bc(_0x392ee4)) {
    return _0x10e01d;
  }
  const _0x4ee628 = await getBotLid(_0x1c21ab).catch(() => null);
  if (!_0x4ee628) {
    return _0x10e01d;
  }
  _0x10e01d = _0x10e01d || {};
  _0x10e01d.contextInfo = _0x10e01d.contextInfo || {};
  _0x10e01d.contextInfo.mentionedJid = _0x10e01d.contextInfo.mentionedJid || [];
  if (_0x10e01d.contextInfo.mentionedJid.includes(_0x4ee628)) {
    return _0x10e01d;
  }
  _0x10e01d.contextInfo.mentionedJid.push(_0x4ee628);
  return _0x10e01d;
};