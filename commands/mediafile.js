const fetch = require("node-fetch");
module.exports = async _0x211be5 => {
  const {
    sock: _0x468227,
    msg: _0xafa96c,
    args: _0x59db38,
    prefix: _0x23a9c2
  } = _0x211be5;
  const _0x1ae991 = _0x59db38[0];
  if (!_0x1ae991) {
    return _0x211be5.reply("📦 *Mediafire Downloader*\n\nUsage: " + _0x23a9c2 + "mediafire <url>\nExample: " + _0x23a9c2 + "mediafire https://www.mediafire.com/file/...");
  }
  try {
    const _0x48e1fc = "https://apiskeith2-production-3020.up.railway.app/download/mfire?url=" + encodeURIComponent(_0x1ae991);
    const _0x1432c0 = await fetch(_0x48e1fc);
    const _0x30c281 = await _0x1432c0.json();
    if (!_0x30c281.status || !_0x30c281.result) {
      throw new Error("No result");
    }
    const {
      fileName: _0x4cfa1d,
      fileType: _0x476dd5,
      size: _0x528f10,
      date: _0x5763d2,
      dl_link: _0x23c817
    } = _0x30c281.result;
    const _0x5da9f9 = "📦 *Mediafire File*\n\n📄 *Name:* " + _0x4cfa1d + "\n📁 *Type:* " + _0x476dd5 + "\n📏 *Size:* " + _0x528f10 + "\n📅 *Date:* " + _0x5763d2 + "\n🔗 *Download:* " + _0x23c817;
    await _0x211be5.reply(_0x5da9f9);
  } catch (_0x3e4d13) {
    _0x211be5.reply("❌ Failed to fetch Mediafire file info.");
  }
};