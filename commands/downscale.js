const {
  processMedia
} = require("../lib/convertStudio");
const exec = async _0x26e7c8 => {
  let _0x183785 = 480;
  if (_0x26e7c8.command === "downscale360" || _0x26e7c8.args[0] === "360") {
    _0x183785 = 360;
  }
  const _0x367123 = await processMedia(_0x26e7c8, "mp4-downscale", {
    width: _0x183785,
    height: _0x183785
  });
  if (!_0x367123) {
    return;
  }
  await _0x26e7c8.sock.sendMessage(_0x26e7c8.jid, {
    video: _0x367123.buffer,
    caption: "✅ Downscaled to " + _0x183785 + "p"
  }, {
    quoted: _0x26e7c8.msg
  });
};
exec.name = "downscale";
exec.aliases = ["downscale480", "downscale360"];
exec.category = "tools";
module.exports = exec;