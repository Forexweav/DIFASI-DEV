const fs = require("fs").promises;
const path = require("path");
module.exports = async _0x269450 => {
  const {
    reply: _0x3c7f7d,
    isOwner: _0x1090d2,
    isSudo: _0x53df04
  } = _0x269450;
  if (!_0x1090d2 && !_0x53df04) {
    return;
  }
  try {
    const _0x8a8c2f = path.join(process.cwd(), "commands");
    const _0x1be6dd = await fs.readdir(_0x8a8c2f);
    const _0x3a8f13 = _0x1be6dd.filter(_0x96389f => _0x96389f.endsWith(".js"));
    const _0x502344 = [..._0x3a8f13].map(_0xdf4684 => _0xdf4684.replace(".js", "")).sort((_0x28464a, _0x36e3d4) => _0x28464a.localeCompare(_0x36e3d4)).join(", ");
    const _0x4a6981 = await Promise.all(_0x3a8f13.map(async _0x36aaf1 => {
      const _0x26fe29 = await fs.stat(path.join(_0x8a8c2f, _0x36aaf1));
      return {
        name: _0x36aaf1.replace(".js", ""),
        mtime: _0x26fe29.mtime.getTime()
      };
    }));
    const _0x5f563b = _0x4a6981.sort((_0x52dd3e, _0x18db9d) => _0x18db9d.mtime - _0x52dd3e.mtime).map(_0x4a74be => _0x4a74be.name).join(", ");
    const _0x110f2e = "Alphabetical order\n" + _0x502344 + "\nLatest\n" + _0x5f563b;
    await _0x3c7f7d(_0x110f2e);
  } catch (_0x265dd2) {
    console.error("Sentence Error:", _0x265dd2);
    await _0x3c7f7d("Error: " + _0x265dd2.message);
  }
};