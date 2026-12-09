const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x54a0df => {
  const _0x45bb9d = await processMedia(_0x54a0df, "sticker");
  if (!_0x45bb9d) {
    return;
  }
  await _0x54a0df.sock.sendMessage(_0x54a0df.jid, {
    sticker: _0x45bb9d.buffer
  }, {
    quoted: _0x54a0df.msg
  });
};
exec.name = "sticker";
exec.aliases = ["s", "tosticker", "towebp"];
exec.category = "tools";
module.exports = exec;