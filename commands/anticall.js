const {
  getStatus,
  VALID_MODES
} = require("../lib/anticallhelper");
const modeCommand = require("./anticallmode");
const msgCommand = require("./anticallmsg");
const resetCommand = require("./anticallreset");
const statusCommand = require("./anticallstatus");
const testCommand = require("./anticalltest");
const whitelistCommand = require("./anticallwhitelist");
const blacklistCommand = require("./anticallblacklist");
const blacklistModeCommand = require("./anticallblacklistmode");
const blacklistMsgCommand = require("./anticallblacklistmsg");
module.exports = async _0x59c884 => {
  const {
    reply: _0x5b1a3d,
    args: _0x1afb87,
    isSudo: _0x35d7d4,
    prefix: _0x2f9639,
    command: _0x9c495f
  } = _0x59c884;
  if (!_0x35d7d4) {
    return _0x5b1a3d("❌ *ACCESS DENIED*\n🔒 Only *owner* or *sudo* users can configure anti-call settings.");
  }
  const _0x269944 = _0x2f9639 === "none" || _0x2f9639 === "" ? "" : _0x2f9639;
  const _0x1a779d = "" + _0x269944 + _0x9c495f;
  const _0xa09a4 = (_0x1afb87[0] || "").toLowerCase();
  const _0x5a9cdb = _0x1afb87.slice(1);
  if (!_0xa09a4) {
    const _0x2b23c7 = getStatus();
    return _0x5b1a3d("📵 *ANTI-CALL SYSTEM*\n" + ("📍 *Mode:* " + _0x2b23c7.mode.toUpperCase() + "\n") + ("🔔 *Status:* " + (_0x2b23c7.enabled ? "✅ ON" : "❌ OFF") + "\n") + ("⚙️ *Action:* " + _0x2b23c7.action + "  |  *Blacklist:* " + _0x2b23c7.blacklistAction + "\n") + ("⚪ *Whitelist:* " + _0x2b23c7.whitelistCount + "   ⚫ *Blacklist:* " + _0x2b23c7.blacklistCount + "\n\n") + "*TOGGLE:*\n" + ("*" + _0x1a779d + " on* / *" + _0x1a779d + " off*\n\n") + "*FILTER:*\n" + ("*" + _0x1a779d + " all* — reject every caller\n") + ("*" + _0x1a779d + " whitelist* — only whitelisted can call\n") + ("*" + _0x1a779d + " blacklist* — only blacklisted rejected\n\n") + "*ACTION (non-blacklist):*\n" + ("*" + _0x1a779d + " msg* — reject + message\n") + ("*" + _0x1a779d + " decline* — silent reject\n") + ("*" + _0x1a779d + " block* — reject + block\n\n") + "*BLACKLIST ACTION / MSG:*\n" + ("*" + _0x1a779d + " blacklistmode msg|decline|block*\n") + ("*" + _0x1a779d + " blacklistmsg <text>*\n\n") + "*LISTS:*\n" + ("*" + _0x1a779d + " whitelist add 256...*\n") + ("*" + _0x1a779d + " whitelist remove 256...*\n") + ("*" + _0x1a779d + " whitelist list* / *clear*\n") + "*(same for blacklist)*\n\n*OTHER:*\n" + ("*" + _0x269944 + "anticallmsg <text>* — custom message\n") + ("*" + _0x269944 + "anticallreset* — reset messages\n") + ("*" + _0x269944 + "anticallstatus* / *" + _0x269944 + "anticalltest*"));
  }
  if (_0xa09a4 === "whitelist" || _0xa09a4 === "blacklist") {
    if (_0x5a9cdb.length === 0) {
      _0x59c884.args = [_0xa09a4];
      return modeCommand(_0x59c884);
    }
    _0x59c884.args = _0x5a9cdb;
    if (_0xa09a4 === "whitelist") {
      return whitelistCommand(_0x59c884);
    } else {
      return blacklistCommand(_0x59c884);
    }
  }
  if (_0xa09a4 === "blacklistmode" || _0xa09a4 === "blmode") {
    _0x59c884.args = _0x5a9cdb;
    return blacklistModeCommand(_0x59c884);
  }
  if (_0xa09a4 === "blacklistmsg" || _0xa09a4 === "blmsg") {
    _0x59c884.args = _0x5a9cdb;
    return blacklistMsgCommand(_0x59c884);
  }
  if (VALID_MODES.includes(_0xa09a4)) {
    _0x59c884.args = [_0xa09a4];
    return modeCommand(_0x59c884);
  }
  if (_0xa09a4 === "msgset" || _0xa09a4 === "setmsg" || _0xa09a4 === "msg") {
    _0x59c884.args = _0x5a9cdb;
    return msgCommand(_0x59c884);
  }
  if (_0xa09a4 === "reset" || _0xa09a4 === "msgreset") {
    _0x59c884.args = _0x5a9cdb;
    return resetCommand(_0x59c884);
  }
  if (_0xa09a4 === "status") {
    return statusCommand(_0x59c884);
  }
  if (_0xa09a4 === "test") {
    _0x59c884.args = _0x5a9cdb;
    return testCommand(_0x59c884);
  }
  return _0x5b1a3d("❌ *UNKNOWN COMMAND*\nUse *" + _0x1a779d + "* for help.");
};