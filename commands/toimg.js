const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x1f80a2 => {
  const _0x3f594f = await processMedia(_0x1f80a2, "webp-to-jpeg");
  if (!_0x3f594f) {
    return;
  }
  await _0x1f80a2.sock.sendMessage(_0x1f80a2.jid, {
    image: _0x3f594f.buffer,
    caption: "✅ Converted to Image"
  }, {
    quoted: _0x1f80a2.msg
  });
};
exec.name = "toimg";
exec.aliases = ["toimage"];
exec.category = "tools";
module.exports = exec;