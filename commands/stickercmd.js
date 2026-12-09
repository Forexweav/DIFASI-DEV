const {
  registerSticker,
  removeMapping,
  listMappings,
  getStickerSha,
  findCommandBySha,
  commandExists
} = require("../lib/stickerCmdHelper");
module.exports = async _0xbdd264 => {
  const {
    reply: _0x101fa6,
    isSudo: _0x1567c9,
    args: _0x5187a2,
    msg: _0x535d7c,
    sock: _0x104cb8,
    prefix: _0x4ceb3e
  } = _0xbdd264;
  if (!_0x1567c9) {
    return _0x101fa6("❌ Only sudo/owner can manage sticker commands.");
  }
  const _0x5eb30a = _0x5187a2[0]?.toLowerCase();
  const _0x436dc0 = _0x5187a2.slice(1).join(" ").trim();
  if (!_0x5eb30a || !["set", "del", "list"].includes(_0x5eb30a)) {
    return _0x101fa6("🎯 *Sticker Command Manager*\n\nUsage:\n" + ("• `" + _0x4ceb3e + "stickercmd set <command>` — map a quoted sticker to a command\n") + ("• `" + _0x4ceb3e + "stickercmd del <command>` — remove a mapping\n") + "  (or reply to a sticker to delete its mapping)\n" + ("• `" + _0x4ceb3e + "stickercmd list` — show all mapped commands\n\n") + "⚠️ Stickers don't support arguments — they run the command directly.");
  }
  if (_0x5eb30a === "list") {
    const _0x47a69e = listMappings();
    if (!_0x47a69e.length) {
      return _0x101fa6("📋 No sticker commands registered.");
    }
    const _0x497047 = _0x47a69e.map(_0x3f9959 => "• *" + _0x3f9959.command + "*").join("\n");
    return _0x101fa6("📋 *Registered Sticker Commands:*\n\n" + _0x497047);
  }
  if (_0x5eb30a === "set") {
    if (!_0x436dc0) {
      return _0x101fa6("❌ Provide a command name to map the sticker to.");
    }
    const _0x3f5de5 = _0x436dc0.toLowerCase();
    if (!commandExists(_0x3f5de5)) {
      return _0x101fa6("❌ Command *" + _0x3f5de5 + "* does not exist.");
    }
    const _0x358c8c = _0x535d7c.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    if (!_0x358c8c || !_0x358c8c.stickerMessage) {
      return _0x101fa6("❌ Please reply to a sticker message to map it.");
    }
    const _0x4cb1c4 = await registerSticker(_0x104cb8, {
      message: _0x358c8c
    }, _0x3f5de5);
    if (_0x4cb1c4.error) {
      return _0x101fa6("❌ " + _0x4cb1c4.error);
    }
    return _0x101fa6("✅ Sticker registered!\nCommand: *" + _0x4cb1c4.command + "*");
  }
  if (_0x5eb30a === "del") {
    let _0x21f5aa = null;
    let _0x336566 = false;
    if (_0x436dc0) {
      const _0x2f9ddb = _0x436dc0.toLowerCase();
      const _0x1f48d1 = listMappings();
      const _0x48708d = _0x1f48d1.find(_0x1a2b59 => _0x1a2b59.command === _0x2f9ddb);
      if (!_0x48708d) {
        return _0x101fa6("❌ No sticker command named *" + _0x2f9ddb + "* found.");
      }
      _0x21f5aa = _0x2f9ddb;
    } else {
      const _0x53e121 = _0x535d7c.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      if (_0x53e121 && _0x53e121.stickerMessage) {
        const _0x59b94f = getStickerSha({
          message: _0x53e121
        });
        const _0x493b89 = findCommandBySha(_0x59b94f);
        if (!_0x493b89) {
          return _0x101fa6("❌ That sticker is not mapped to any command.");
        }
        _0x21f5aa = _0x59b94f;
        _0x336566 = true;
      } else {
        return _0x101fa6("❌ Provide a command name to delete, or reply to a sticker.");
      }
    }
    const _0x1bb3be = removeMapping(_0x21f5aa);
    if (!_0x1bb3be) {
      return _0x101fa6("❌ Failed to remove mapping.");
    }
    return _0x101fa6("✅ Sticker mapping removed.");
  }
};