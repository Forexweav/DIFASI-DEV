const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x53c69a => {
  const _0x45c1e8 = await processMedia(_0x53c69a, "reverse");
  if (!_0x45c1e8) {
    return;
  }
  const _0x714064 = _0x45c1e8.mimetype || "video/mp4";
  if (_0x714064.includes("audio")) {
    await _0x53c69a.sock.sendMessage(_0x53c69a.jid, {
      audio: _0x45c1e8.buffer,
      mimetype: _0x714064
    }, {
      quoted: _0x53c69a.msg
    });
  } else {
    await _0x53c69a.sock.sendMessage(_0x53c69a.jid, {
      video: _0x45c1e8.buffer,
      caption: "✅ Reversed"
    }, {
      quoted: _0x53c69a.msg
    });
  }
};
exec.name = "reverse";
exec.category = "tools";
module.exports = exec;