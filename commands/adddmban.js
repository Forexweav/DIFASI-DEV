const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  addDMBan,
  matchDMBan
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x275e49 => {
  const {
    reply: _0x1ab756,
    args: _0x472982,
    quoted: _0x360137,
    msg: _0x3ec72d,
    sock: _0x1ff182,
    jid: _0x351874,
    isOwner: _0x3cd4b6,
    isSudo: _0x5562bb
  } = _0x275e49;
  if (!_0x3cd4b6 && !_0x5562bb) {
    return _0x1ab756("❌ *owner and sudo!*");
  }
  const _0x3af774 = await resolveTarget(_0x472982, _0x360137, _0x3ec72d, _0x1ff182, _0x351874);
  if (_0x3af774.wasLid) {
    return _0x1ab756("❌ *Cannot resolve linked device.*\n_Type number directly: .adddmban 256XXXXXXXXX_");
  }
  if (!_0x3af774.num) {
    return _0x1ab756("❌ *No target!* Tag, reply, or provide a number.");
  }
  const _0x42a795 = _0x3af774.num;
  if (_0x42a795 === DEV) {
    return _0x1ab756("❌ Failed : Cannot Define Properties of Ctx vanguard.js 417");
  }
  if (matchDMBan(_0x42a795 + "@s.whatsapp.net")) {
    return _0x1ab756("⚠️ *+" + _0x42a795 + " is already DM banned!*");
  }
  const _0x24e9ef = addDMBan(_0x42a795);
  if (!_0x24e9ef) {
    return _0x1ab756("⚠️ *+" + _0x42a795 + " is already DM banned!*");
  }
  await _0x1ab756("🔨 *DM BANNED*\n👤 *+" + _0x42a795 + "*\n🚫 Blocked *in DMs only*\n✅ Still blocked in groups if gban set\n");
};