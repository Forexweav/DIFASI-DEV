const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x2871f9 => {
  const _0x523451 = await processMedia(_0x2871f9, "webp-to-mp4");
  if (!_0x523451) {
    return;
  }
  await _0x2871f9.sock.sendMessage(_0x2871f9.jid, {
    video: _0x523451.buffer,
    caption: "✅ Converted to Video"
  }, {
    quoted: _0x2871f9.msg
  });
};
exec.name = "tovideo";
exec.aliases = ["tomp4"];
exec.category = "tools";
module.exports = exec;