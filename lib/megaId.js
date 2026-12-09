const crypto = require("crypto");
const SECRET = "c55142d45ff42299f4af829975c47d77d3bd3164721632ce1ad11a8d7d2ceccc";
const mac = _0x26e3c8 => crypto.createHmac("sha256", SECRET).update(_0x26e3c8).digest("hex").slice(0, 10).toUpperCase();
const makeMegaId = () => {
  const _0x368897 = crypto.randomBytes(8).toString("hex").toUpperCase();
  return "MGB" + _0x368897 + mac(_0x368897);
};
const isMegaId = _0x129833 => !!_0x129833 && _0x129833.length === 29 && _0x129833.startsWith("MGB") && _0x129833.slice(19) === mac(_0x129833.slice(3, 19));
const applyMegaId = _0x481536 => {
  if (!_0x481536 || _0x481536.__megaIdApplied) {
    return _0x481536;
  }
  _0x481536.__megaIdApplied = true;
  const _0x4daa09 = _0x481536.sendMessage.bind(_0x481536);
  _0x481536.sendMessage = (_0x55bb8f, _0x34875e, _0x17fab2 = {}) => _0x4daa09(_0x55bb8f, _0x34875e, {
    messageId: makeMegaId(),
    messageIdFactory: makeMegaId,
    ..._0x17fab2
  });
  if (typeof _0x481536.relayMessage === "function") {
    const _0x31ebc7 = _0x481536.relayMessage.bind(_0x481536);
    _0x481536.relayMessage = (_0x1f0f32, _0x3c153a, _0x55caa4 = {}) => _0x31ebc7(_0x1f0f32, _0x3c153a, isMegaId(_0x55caa4.messageId) ? _0x55caa4 : {
      ..._0x55caa4,
      messageId: makeMegaId()
    });
  }
  return _0x481536;
};
module.exports = {
  makeMegaId: makeMegaId,
  isMegaId: isMegaId,
  applyMegaId: applyMegaId
};