const {
  downloadJSON,
  downloadVideo,
  sendVideo
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x15a8cc => {
  const {
    args: _0x2cea78,
    reply: _0x318138,
    react: _0x2de7a8,
    prefix: _0x5db421,
    fromGroup: _0x1f8178,
    isOwner: _0x588445,
    isSudo: _0x57b01c,
    sock: _0x1ab7d0,
    jid: _0x5e7af0,
    sender: _0x5a907f
  } = _0x15a8cc;
  if (_0x1f8178 && !_0x588445 && !_0x57b01c) {
    const _0xc8eb3b = await isSenderAdmin(_0x1ab7d0, _0x5e7af0, _0x5a907f).catch(() => false);
    if (!_0xc8eb3b) {
      return _0x318138("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  const _0x4a82ef = _0x2cea78[0]?.trim();
  if (!_0x4a82ef) {
    return _0x318138("📥 Usage: " + _0x5db421 + "xndl <video_url>\nGet the URL from " + _0x5db421 + "xnsearch");
  }
  await _0x2de7a8("⏳");
  try {
    const _0x29c1c2 = await downloadJSON("/download/xnxx", _0x4a82ef);
    const _0x3cc980 = _0x29c1c2?.files?.high || _0x29c1c2?.files?.low;
    if (!_0x3cc980) {
      throw new Error("No download link");
    }
    await _0x318138("🎬 *" + (_0x29c1c2.title || "Video") + "*\n⏱ Duration: " + (_0x29c1c2.duration || "N/A") + "s\n📥 Downloading...");
    const _0x4403a0 = await downloadVideo(_0x3cc980);
    await sendVideo(_0x15a8cc, _0x4403a0, "🎬 " + (_0x29c1c2.title || ""));
    await _0x2de7a8("✅");
    setTimeout(() => _0x1ab7d0.sendMessage(_0x5e7af0, {
      react: {
        text: "",
        key: _0x15a8cc.msg.key
      }
    }).catch(() => {}), 3000);
  } catch (_0x27cfd2) {
    await _0x2de7a8("❌");
    await _0x318138("❌ " + _0x27cfd2.message);
  }
};