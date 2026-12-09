const {
  downloadJSON,
  downloadVideo,
  sendVideo
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x5db4e0 => {
  const {
    args: _0x3bf0e1,
    reply: _0x11b742,
    react: _0x17cbea,
    prefix: _0x2e128c,
    fromGroup: _0x43cf75,
    isOwner: _0x3738a7,
    isSudo: _0x176d4d,
    sock: _0x2d4aad,
    jid: _0x394646,
    sender: _0x2272b8
  } = _0x5db4e0;
  if (_0x43cf75 && !_0x3738a7 && !_0x176d4d) {
    const _0xf9ac7a = await isSenderAdmin(_0x2d4aad, _0x394646, _0x2272b8).catch(() => false);
    if (!_0xf9ac7a) {
      return _0x11b742("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  const _0x5696d6 = _0x3bf0e1[0]?.trim();
  if (!_0x5696d6) {
    return _0x11b742("📥 Usage: " + _0x2e128c + "xxdl <video_url>\nGet the URL from " + _0x2e128c + "xxsearch");
  }
  await _0x17cbea("⏳");
  try {
    const _0x5bd9e5 = await downloadJSON("/download/xvideos", _0x5696d6);
    if (!_0x5bd9e5?.download_url) {
      throw new Error("Download link missing");
    }
    await _0x11b742("🎬 *" + (_0x5bd9e5.title || "Video") + "*\n⏱ Size: " + (_0x5bd9e5.size || "N/A") + "\n📥 Downloading...");
    const _0x15bec5 = await downloadVideo(_0x5bd9e5.download_url);
    await sendVideo(_0x5db4e0, _0x15bec5, "🎬 " + (_0x5bd9e5.title || ""));
    await _0x17cbea("✅");
    setTimeout(() => _0x2d4aad.sendMessage(_0x394646, {
      react: {
        text: "",
        key: _0x5db4e0.msg.key
      }
    }).catch(() => {}), 3000);
  } catch (_0x994803) {
    await _0x17cbea("❌");
    await _0x11b742("❌ " + _0x994803.message);
  }
};