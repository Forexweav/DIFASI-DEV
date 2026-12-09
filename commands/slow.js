const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x195764 => {
  const _0x1d3c12 = await processMedia(_0x195764, "slow");
  if (!_0x1d3c12) {
    return;
  }
  const _0x3402b4 = _0x1d3c12.mimetype || "video/mp4";
  if (_0x3402b4.includes("audio")) {
    await _0x195764.sock.sendMessage(_0x195764.jid, {
      audio: _0x1d3c12.buffer,
      mimetype: _0x3402b4
    }, {
      quoted: _0x195764.msg
    });
  } else {
    await _0x195764.sock.sendMessage(_0x195764.jid, {
      video: _0x1d3c12.buffer,
      caption: "✅ Slowed"
    }, {
      quoted: _0x195764.msg
    });
  }
};
exec.name = "slow";
exec.category = "tools";
module.exports = exec;