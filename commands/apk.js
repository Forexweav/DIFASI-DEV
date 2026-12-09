const axios = require("axios");
const pkg = require("api-qasim");
module.exports = async _0x272038 => {
  const {
    sock: _0x4665d0,
    jid: _0x3c5019,
    msg: _0x249f5f,
    args: _0x5d9486,
    prefix: _0x1652ff,
    command: _0x173514,
    reply: _0x32cf7c
  } = _0x272038;
  const _0x4dfdfd = _0x5d9486.join(" ").trim();
  if (!_0x4dfdfd) {
    return _0x32cf7c("\n📱 *DIFASI APK DL*\n\n" + ("*Usage:* `" + _0x1652ff + _0x173514 + " <app_name>`\n") + ("*Example:* `" + _0x1652ff + _0x173514 + " Telegram`\n") + "");
  }
  await _0x32cf7c("🔎 *Scanning servers for APK files...*");
  try {
    const _0x11b5f5 = await pkg.apksearch(_0x4dfdfd);
    if (!_0x11b5f5?.data || _0x11b5f5.data.length === 0) {
      return _0x32cf7c("❌ *Error:* No APKs found for that query.");
    }
    const _0x578aa2 = _0x11b5f5.data;
    const _0x4aa156 = _0x578aa2[0];
    let _0x21ba20 = "\n";
    _0x21ba20 += "📱 *APK SEARCH RESULTS*\n";
    _0x21ba20 += "\n";
    _0x21ba20 += "🎯 *Query:* " + _0x4dfdfd + "\n";
    _0x21ba20 += "💡 *Action:* Reply with a number (1-" + _0x578aa2.length + ")\n";
    _0x21ba20 += "\n";
    _0x578aa2.forEach((_0x3c5609, _0x506caa) => {
      _0x21ba20 += "*" + (_0x506caa + 1) + ".* " + _0x3c5609.judul + "\n";
      _0x21ba20 += "└ 👨‍💻 *Dev:* " + _0x3c5609.dev + " | ⭐ " + _0x3c5609.rating + "\n";
    });
    _0x21ba20 += "> _DIFASI BOT Archive_";
    const _0x39f2ea = await _0x4665d0.sendMessage(_0x3c5019, {
      image: {
        url: _0x4aa156.thumb
      },
      caption: _0x21ba20
    }, {
      quoted: _0x249f5f
    });
    const _0x1f62ce = setTimeout(async () => {
      _0x4665d0.ev.off("messages.upsert", _0x53a766);
    }, 300000);
    const _0x53a766 = async ({
      messages: _0x3068a2
    }) => {
      const _0x5f253b = _0x3068a2[0];
      if (!_0x5f253b?.message || _0x5f253b.key.remoteJid !== _0x3c5019) {
        return;
      }
      const _0x102b72 = _0x5f253b.message?.extendedTextMessage?.contextInfo;
      if (!_0x102b72?.stanzaId || _0x102b72.stanzaId !== _0x39f2ea.key.id) {
        return;
      }
      const _0x381ade = _0x5f253b.message.conversation || _0x5f253b.message.extendedTextMessage?.text || "";
      const _0x2309d7 = parseInt(_0x381ade.trim());
      if (isNaN(_0x2309d7) || _0x2309d7 < 1 || _0x2309d7 > _0x578aa2.length) {
        return;
      }
      clearTimeout(_0x1f62ce);
      _0x4665d0.ev.off("messages.upsert", _0x53a766);
      const _0x27224f = _0x578aa2[_0x2309d7 - 1];
      await _0x32cf7c("⬇️ *Downloading:* " + _0x27224f.judul + "\n*Status:* Please wait...");
      try {
        const _0x1d4ad5 = "https://discardapi.dpdns.org/api/apk/dl/android1?apikey=guru&url=" + encodeURIComponent(_0x27224f.link);
        const _0x75ba64 = await axios.get(_0x1d4ad5);
        const _0x269f3b = _0x75ba64.data?.result;
        if (!_0x269f3b?.url) {
          throw new Error("Download link expired or invalid.");
        }
        const _0x10482c = _0x269f3b.name.replace(/[^\w.-]/g, "_");
        const _0x98dd3d = "\n📦 *APK DOWNLOAD READY*\n\n" + ("📛 *Name:* " + _0x269f3b.name + "\n") + ("⚖️ *Size:* " + _0x269f3b.size + "\n") + ("📱 *Req:* " + _0x269f3b.requirement + "\n") + "\n> _DIFASI BOT Reality_";
        await _0x4665d0.sendMessage(_0x3c5019, {
          document: {
            url: _0x269f3b.url
          },
          fileName: _0x10482c + ".apk",
          mimetype: "application/vnd.android.package-archive",
          caption: _0x98dd3d
        }, {
          quoted: _0x5f253b
        });
      } catch (_0x44ea61) {
        await _0x32cf7c("❌ *Download Failed:* " + _0x44ea61.message);
      }
    };
    _0x4665d0.ev.on("messages.upsert", _0x53a766);
  } catch (_0x3ca6d8) {
    console.error("APK Plugin Error:", _0x3ca6d8);
    await _0x32cf7c("❌ *System Error:* Failed to process APK request.");
  }
};