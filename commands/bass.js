const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x5923d0 => {
  const _0x4273a2 = await processMedia(_0x5923d0, "bass");
  if (!_0x4273a2) {
    return;
  }
  const _0x582f4c = _0x4273a2.mimetype || "audio/mpeg";
  if (_0x582f4c.includes("video")) {
    await _0x5923d0.sock.sendMessage(_0x5923d0.jid, {
      video: _0x4273a2.buffer,
      caption: "✅ Bass Boosted"
    }, {
      quoted: _0x5923d0.msg
    });
  } else {
    await _0x5923d0.sock.sendMessage(_0x5923d0.jid, {
      audio: _0x4273a2.buffer,
      mimetype: _0x582f4c
    }, {
      quoted: _0x5923d0.msg
    });
  }
};
exec.name = "bass";
exec.category = "tools";
module.exports = exec;