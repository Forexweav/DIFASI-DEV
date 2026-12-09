const {
  setCustomMessage,
  getMessage
} = require("../lib/anticallhelper");
module.exports = async _0x250a8a => {
  const {
    reply: _0x42682d,
    args: _0x4a4301,
    isSudo: _0xfd2664,
    sock: _0x393a13
  } = _0x250a8a;
  if (!_0xfd2664) {
    return _0x42682d("❌ *ACCESS DENIED*\n🔒 Owner/Sudo only command.\n");
  }
  const _0x575475 = _0x4a4301.join(" ");
  if (!_0x575475) {
    const _0x4bb990 = getMessage();
    return _0x42682d("📝 *ANTI-CALL MESSAGE*\n*Current message:*\n" + ("_" + _0x4bb990 + "_\n") + "🛠️ *USAGE:*\n.anticallmsg <your message>\n*Variables:*\n• {caller} — Callers number\n• {me} — Bot name\n• {calltype} — voice/video\n• {time} — Current time\n*Example:*\n.anticallmsg Hey {caller}, {me} is busy!\n");
  }
  const _0x547cd9 = setCustomMessage(_0x575475);
  if (_0x547cd9) {
    const _0x3b1ea2 = _0x575475.replace(/{caller}/gi, "2567XXXXXXX").replace(/{me}/gi, _0x393a13.user?.name || "DIFASI BOT").replace(/{calltype}/gi, "voice").replace(/{time}/gi, new Date().toLocaleString("en-KE", {
      timeZone: "Africa/Nairobi"
    }));
    return _0x42682d("✅ *MESSAGE SET*\n📝 *Preview:*\n" + ("_" + _0x3b1ea2 + "_\n") + "");
  } else {
    return _0x42682d("❌ *FAILED*\nCould not save message.\n");
  }
};