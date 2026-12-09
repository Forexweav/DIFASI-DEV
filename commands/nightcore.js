const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x3a0088 => {
  const _0x1c900b = await processMedia(_0x3a0088, "nightcore");
  if (!_0x1c900b) {
    return;
  }
  const _0x1a4328 = _0x1c900b.mimetype || "audio/mpeg";
  if (_0x1a4328.includes("video")) {
    await _0x3a0088.sock.sendMessage(_0x3a0088.jid, {
      video: _0x1c900b.buffer,
      caption: "✅ Nightcore"
    }, {
      quoted: _0x3a0088.msg
    });
  } else {
    await _0x3a0088.sock.sendMessage(_0x3a0088.jid, {
      audio: _0x1c900b.buffer,
      mimetype: _0x1a4328
    }, {
      quoted: _0x3a0088.msg
    });
  }
};
exec.name = "nightcore";
exec.category = "tools";
module.exports = exec;