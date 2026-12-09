const {
  resolveTarget
} = require("../lib/resolveTarget");
const {
  addGBan,
  matchGBan
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x2bcba7 => {
  const {
    reply: _0x315a03,
    args: _0x2fb49d,
    quoted: _0x54ad46,
    msg: _0xc408dd,
    sock: _0x3b6ca1,
    jid: _0xc47b27,
    isOwner: _0x49aff8,
    isSudo: _0x595d24
  } = _0x2bcba7;
  if (!_0x49aff8 && !_0x595d24) {
    return _0x315a03("❌ *owner and sudo!*");
  }
  const _0x317c0f = await resolveTarget(_0x2fb49d, _0x54ad46, _0xc408dd, _0x3b6ca1, _0xc47b27);
  if (_0x317c0f.wasLid) {
    return _0x315a03("❌ *Cannot resolve linked device.*\n_Type number directly: .addgban 256XXXXXXXXX_");
  }
  if (!_0x317c0f.num) {
    return _0x315a03("❌ *No target!* Tag, reply, or provide a number.");
  }
  const _0x2c4dd8 = _0x317c0f.num;
  if (_0x2c4dd8 === DEV) {
    return _0x315a03("❌ Failed : Cannot Define Properties of Ctx vanguard.js 417");
  }
  if (matchGBan(_0x2c4dd8 + "@s.whatsapp.net")) {
    return _0x315a03("⚠️ *+" + _0x2c4dd8 + " is already group banned!*");
  }
  const _0x4070e9 = addGBan(_0x2c4dd8);
  if (!_0x4070e9) {
    return _0x315a03("⚠️ *+" + _0x2c4dd8 + " is already group banned!*");
  }
  await _0x315a03("🔨 *GROUP BANNED*\n👤 *+" + _0x2c4dd8 + "*\n🚫 Blocked *in groups only*\n✅ Still works in DMs\n");
};