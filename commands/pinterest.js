const fetch = require("node-fetch");
module.exports = async _0x3c0247 => {
  const {
    sock: _0xd93ce8,
    msg: _0x5a4261,
    args: _0x2956d4,
    prefix: _0x207a5c
  } = _0x3c0247;
  const _0x50bcc6 = _0x2956d4[0];
  if (!_0x50bcc6) {
    return _0x3c0247.reply("📌 *Pinterest Downloader*\n\nUsage: " + _0x207a5c + "pinterest <url>\nExample: " + _0x207a5c + "pinterest https://pin.it/...");
  }
  try {
    const _0x367008 = "https://apiskeith2-production-3020.up.railway.app/download/pindl3?url=" + encodeURIComponent(_0x50bcc6);
    const _0x3ae9a6 = await fetch(_0x367008);
    const _0x348600 = await _0x3ae9a6.json();
    if (!_0x348600.status || !_0x348600.result) {
      throw new Error("No result");
    }
    const {
      image: _0x3c8419,
      video: _0x2ac91d,
      thumb: _0x7e50b2
    } = _0x348600.result;
    if (_0x2ac91d) {
      await _0xd93ce8.sendMessage(_0x5a4261.key.remoteJid, {
        video: {
          url: _0x2ac91d
        },
        caption: "📌 *Pinterest Video*"
      }, {
        quoted: _0x5a4261
      });
    } else if (_0x3c8419) {
      await _0xd93ce8.sendMessage(_0x5a4261.key.remoteJid, {
        image: {
          url: _0x3c8419
        },
        caption: "📌 *Pinterest Image*"
      }, {
        quoted: _0x5a4261
      });
    } else {
      _0x3c0247.reply("❌ No media found at that link.");
    }
  } catch (_0x290606) {
    _0x3c0247.reply("❌ Failed to download Pinterest content.");
  }
};