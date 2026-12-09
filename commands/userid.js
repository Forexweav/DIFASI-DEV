module.exports = async _0x5de8ef => {
  const {
    reply: _0x5efa7c,
    msg: _0x43497b,
    mentions: _0x1d63c8
  } = _0x5de8ef;
  const _0x34cbd3 = _0xb26fad => {
    const _0x3dcb7d = _0xb26fad.message;
    if (!_0x3dcb7d) {
      return null;
    }
    const _0x59086c = _0x3dcb7d.extendedTextMessage;
    if (_0x59086c?.contextInfo?.quotedMessage) {
      return {
        message: _0x59086c.contextInfo.quotedMessage,
        sender: _0x59086c.contextInfo.participant || _0x59086c.contextInfo.remoteJid,
        stanzaId: _0x59086c.contextInfo.stanzaId
      };
    }
    for (const _0x3ca7de of Object.keys(_0x3dcb7d)) {
      const _0x479f95 = _0x3dcb7d[_0x3ca7de];
      if (_0x479f95?.contextInfo?.quotedMessage) {
        return {
          message: _0x479f95.contextInfo.quotedMessage,
          sender: _0x479f95.contextInfo.participant || _0x479f95.contextInfo.remoteJid,
          stanzaId: _0x479f95.contextInfo.stanzaId
        };
      }
    }
    return null;
  };
  let _0x38ee67 = null;
  const _0x14d2c2 = _0x34cbd3(_0x43497b);
  if (_0x14d2c2?.sender) {
    _0x38ee67 = _0x14d2c2.sender;
  } else if (_0x1d63c8 && _0x1d63c8.length > 0) {
    _0x38ee67 = _0x1d63c8[0];
  }
  if (!_0x38ee67) {
    return _0x5efa7c("❌ Please reply to a user’s message or tag them with @mention.\nUsage: .userid (reply to message)  or  .userid @user");
  }
  let _0x1fde63 = null;
  if (_0x38ee67.includes("@s.whatsapp.net")) {
    _0x1fde63 = _0x38ee67.split("@")[0];
  } else if (_0x38ee67.includes("@lid")) {}
  const _0x11cb26 = "👤 *User ID*\n" + ("🆔 JID: " + _0x38ee67) + (_0x1fde63 ? "\n📱 Phone: +" + _0x1fde63 : "");
  return _0x5efa7c(_0x11cb26);
};