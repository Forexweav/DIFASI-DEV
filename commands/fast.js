const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x5b34f8 => {
  const _0x9520dd = await processMedia(_0x5b34f8, "fast");
  if (!_0x9520dd) {
    return;
  }
  const _0x4c8297 = _0x9520dd.mimetype || "video/mp4";
  if (_0x4c8297.includes("audio")) {
    await _0x5b34f8.sock.sendMessage(_0x5b34f8.jid, {
      audio: _0x9520dd.buffer,
      mimetype: _0x4c8297
    }, {
      quoted: _0x5b34f8.msg
    });
  } else {
    await _0x5b34f8.sock.sendMessage(_0x5b34f8.jid, {
      video: _0x9520dd.buffer,
      caption: "✅ Sped Up"
    }, {
      quoted: _0x5b34f8.msg
    });
  }
};
exec.name = "fast";
exec.category = "tools";
module.exports = exec;