const {
  processMedia
} = require("../lib/convertStudio");
const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  exec
} = require("child_process");
const {
  promisify
} = require("util");
const execAsync = promisify(exec);
async function execute(_0x26b396) {
  const _0x1f4c30 = await processMedia(_0x26b396, "tomp3");
  if (!_0x1f4c30) {
    return;
  }
  try {
    let _0x19e3ed = _0x1f4c30.seconds || 0;
    if (!_0x19e3ed && _0x1f4c30.buffer) {
      const _0x2ff0d9 = path.join(os.tmpdir(), "tomp3_" + Date.now() + ".mp3");
      try {
        fs.writeFileSync(_0x2ff0d9, _0x1f4c30.buffer);
        const {
          stdout: _0x5ce9d0
        } = await execAsync("ffprobe -v error -show_entries format=duration -of csv=p=0 \"" + _0x2ff0d9 + "\"");
        _0x19e3ed = Math.floor(parseFloat(_0x5ce9d0) || 0);
      } catch {}
      try {
        fs.unlinkSync(_0x2ff0d9);
      } catch {}
    }
    await _0x26b396.sock.sendMessage(_0x26b396.jid, {
      audio: _0x1f4c30.buffer,
      mimetype: _0x1f4c30.mimetype,
      fileName: "audio.mp3",
      seconds: _0x19e3ed,
      ptt: false
    }, {
      quoted: _0x26b396.msg
    });
  } catch (_0x23365d) {
    await _0x26b396.reply("❌ Failed to send audio: " + _0x23365d.message);
  }
}
module.exports = execute;
module.exports.execute = execute;
module.exports.name = "tomp3";
module.exports.aliases = ["toaudio", "tomp3audio"];
module.exports.category = "tools";