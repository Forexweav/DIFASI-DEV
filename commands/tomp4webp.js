const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x8b1b6d => {
  const _0x233b3a = await processMedia(_0x8b1b6d, "mp4-to-webp");
  if (!_0x233b3a) {
    return;
  }
  await _0x8b1b6d.sock.sendMessage(_0x8b1b6d.jid, {
    sticker: _0x233b3a.buffer
  }, {
    quoted: _0x8b1b6d.msg
  });
};
exec.name = "tomp4webp";
exec.aliases = ["togif"];
exec.category = "tools";
module.exports = exec;