const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x4a91c => {
  const _0x5a0635 = await processMedia(_0x4a91c, "compress");
  if (!_0x5a0635) {
    return;
  }
  await _0x4a91c.sock.sendMessage(_0x4a91c.jid, {
    video: _0x5a0635.buffer,
    caption: "✅ Compressed"
  }, {
    quoted: _0x4a91c.msg
  });
};
exec.name = "compress";
exec.category = "tools";
module.exports = exec;