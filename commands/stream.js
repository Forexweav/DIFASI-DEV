const axios = require("axios");
const path = require("path");
module.exports = async _0x44b613 => {
  const {
    sock: _0x40b007,
    jid: _0x5ee32e,
    msg: _0x45ad9c,
    args: _0x56e7dd,
    isOwner: _0x1e1acb,
    isSudo: _0x4802b1,
    reply: _0x5371df,
    prefix: _0x3bbbc9,
    command: _0x28cc89
  } = _0x44b613;
  if (!_0x1e1acb && !_0x4802b1) {
    return _0x5371df("❌ *Access Denied:* Remote streaming is restricted.");
  }
  const _0x48ee77 = _0x56e7dd[0]?.trim();
  if (!_0x48ee77 || !_0x48ee77.startsWith("http")) {
    return _0x5371df("╭───────────────━⊷\n┃ 🛰️ *DIFASI STREAMER*\n╰───────────────━⊷\n" + ("*Usage:* `" + _0x3bbbc9 + _0x28cc89 + " <url>`\n") + ("*Example:* `" + _0x3bbbc9 + _0x28cc89 + " https://uguu.se/file.mp4`\n") + "╰───────────────━⊷");
  }
  await _0x5371df("⚡ *Establishing secure stream connection...*");
  try {
    const _0x269ce1 = await axios.head(_0x48ee77);
    const _0x22502a = _0x269ce1.headers["content-type"] || "";
    const _0x5f0232 = _0x269ce1.headers["content-length"];
    const _0x495f62 = path.basename(new URL(_0x48ee77).pathname) || "vanguard_file";
    if (_0x5f0232 && parseInt(_0x5f0232) > 104857600) {
      return _0x5371df("❌ *Limit Exceeded:* File is too large to stream (>100MB).");
    }
    const _0x5833e9 = "╭───────────────━⊷\n┃ 🛰️ *INCOMING STREAM*\n╰───────────────━⊷\n" + ("┃ 📛 *File:* " + _0x495f62 + "\n") + ("┃ 🌐 *Type:* " + _0x22502a + "\n") + ("┃ 📊 *Size:* " + (_0x5f0232 ? (_0x5f0232 / 1024 / 1024).toFixed(2) + " MB" : "Unknown") + "\n") + "╰───────────────━⊷\n> _DIFASI BOT is on Fire 🔥_";
    const _0x16b952 = {
      url: _0x48ee77
    };
    const _0x125476 = {
      quoted: _0x45ad9c,
      caption: _0x5833e9
    };
    if (_0x22502a.includes("image")) {
      await _0x40b007.sendMessage(_0x5ee32e, {
        image: _0x16b952,
        caption: _0x5833e9
      }, {
        quoted: _0x45ad9c
      });
    } else if (_0x22502a.includes("video")) {
      await _0x40b007.sendMessage(_0x5ee32e, {
        video: _0x16b952,
        caption: _0x5833e9
      }, {
        quoted: _0x45ad9c
      });
    } else if (_0x22502a.includes("audio")) {
      await _0x40b007.sendMessage(_0x5ee32e, {
        audio: _0x16b952,
        mimetype: "audio/mpeg",
        ptt: _0x48ee77.includes(".mp3") ? false : true
      }, {
        quoted: _0x45ad9c
      });
    } else {
      await _0x40b007.sendMessage(_0x5ee32e, {
        document: _0x16b952,
        fileName: _0x495f62,
        mimetype: _0x22502a || "application/octet-stream",
        caption: _0x5833e9
      }, {
        quoted: _0x45ad9c
      });
    }
  } catch (_0x5a8a41) {
    console.error("Stream Error:", _0x5a8a41);
    await _0x5371df("❌ *Stream Failed:* " + _0x5a8a41.message + "\n_Ensure the link is direct and still active._");
  }
};