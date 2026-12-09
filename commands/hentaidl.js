const {
  fetchJSON,
  downloadVideo,
  sendVideo
} = require("../lib/videoHelper");
const {
  isSenderAdmin
} = require("../lib/utils");
module.exports = async _0x27b5da => {
  const {
    args: _0x506ac4,
    reply: _0x432e08,
    react: _0x4ecce8,
    prefix: _0x2fab3f,
    fromGroup: _0x1ef172,
    isOwner: _0x1143eb,
    isSudo: _0x10c999,
    sock: _0x17fba8,
    jid: _0x12c709,
    sender: _0x5993a5
  } = _0x27b5da;
  if (_0x1ef172 && !_0x1143eb && !_0x10c999) {
    const _0x36ed5c = await isSenderAdmin(_0x17fba8, _0x12c709, _0x5993a5).catch(() => false);
    if (!_0x36ed5c) {
      return _0x432e08("❌ Only admins/sudo can use video commands in groups.");
    }
  }
  const _0x3d9bcc = _0x506ac4[0]?.trim();
  if (!_0x3d9bcc) {
    return _0x432e08("📥 Usage: " + _0x2fab3f + "hentaidl <index or video_url>\nGet the index from " + _0x2fab3f + "hentai");
  }
  await _0x4ecce8("⏳");
  try {
    let _0x5731b7 = null;
    let _0x5ee4d2 = "hentai video";
    if (/^https?:\/\//i.test(_0x3d9bcc)) {
      _0x5731b7 = _0x3d9bcc;
    } else {
      const _0x555e39 = parseInt(_0x3d9bcc);
      if (isNaN(_0x555e39) || _0x555e39 < 1) {
        throw new Error("Invalid index. Provide a number or a video URL.");
      }
      const _0x5c9bbd = await fetchJSON("/dl/hentaivid");
      if (!Array.isArray(_0x5c9bbd) || _0x5c9bbd.length === 0) {
        throw new Error("No videos available");
      }
      const _0x14c067 = _0x5c9bbd[_0x555e39 - 1];
      if (!_0x14c067) {
        throw new Error("Index out of range.");
      }
      _0x5ee4d2 = _0x14c067.title || _0x5ee4d2;
      _0x5731b7 = _0x14c067.media?.video_url || _0x14c067.media?.fallback_url;
      if (!_0x5731b7) {
        throw new Error("No download URL found for this video.");
      }
    }
    await _0x432e08("🎬 *" + _0x5ee4d2 + "*\n📥 Downloading...");
    const _0x32b9ae = await downloadVideo(_0x5731b7);
    await sendVideo(_0x27b5da, _0x32b9ae, "🎬 " + _0x5ee4d2);
    await _0x4ecce8("✅");
    setTimeout(() => _0x17fba8.sendMessage(_0x12c709, {
      react: {
        text: "",
        key: _0x27b5da.msg.key
      }
    }).catch(() => {}), 3000);
  } catch (_0x3ce6e8) {
    await _0x4ecce8("❌");
    await _0x432e08("❌ " + _0x3ce6e8.message);
  }
};