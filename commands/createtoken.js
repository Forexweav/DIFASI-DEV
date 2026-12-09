module.exports = async _0x54aa7a => {
  const {
    sock: _0x99f94,
    msg: _0x745d19,
    jid: _0x1de113,
    args: _0x49bdb5,
    reply: _0x23dace,
    isMaster: _0x3bab23,
    isOwner: _0x105105,
    fromGroup: _0x316846,
    config: _0x2825fa,
    botName: _0x551694
  } = _0x54aa7a;
  if (!_0x3bab23) {
    return _0x23dace("❌ Command Restricted To Master bot only.");
  }
  if (!_0x105105) {
    return _0x23dace("❌ Command Restricted To Master owner only.");
  }
  if (_0x316846) {
    return _0x23dace("❌ For Privacy This command can only be used in Dms");
  }
  const _0x16c24e = require("../functions/tokenStore");
  const _0x329f35 = _0x49bdb5[0]?.trim() || null;
  if (_0x329f35 && !/^[A-Za-z0-9]{3,15}$/.test(_0x329f35)) {
    return _0x23dace("❌ Bot ID must be 3–15 characters, letters and numbers only.");
  }
  const _0x417376 = _0x16c24e.createTicketToken(_0x329f35);
  if (_0x417376.error === "BOTID_EXISTS") {
    return _0x23dace("❌ Bot ID `" + _0x329f35 + "` already exists. Choose another or omit.");
  }
  if (_0x417376.error === "INVALID_BOTID") {
    return _0x23dace("❌ Invalid bot ID. Use 3–15 letters/numbers.");
  }
  const {
    token: _0x416f0f,
    botId: _0x39d5b0
  } = _0x417376;
  const _0x273514 = _0x16c24e.getPublicUrl();
  const _0x1558ae = _0x551694 || _0x2825fa && _0x2825fa.botName || "DIFASI BOT";
  const _0x122390 = "🎫 *Pairing Ticket*\n\n" + ("🔑 *Token:*\n" + _0x416f0f + "\n\n") + ("🤖 *Bot ID:* " + _0x39d5b0 + "\n") + "📡 *Status:* LOGGEDOUT — Ready to pair\n" + ("🌐 *Dashboard:*\n" + _0x273514 + "\n\n") + "_Give this token privately. Recipient can pair any time._";
  const _0x4f7896 = [{
    text: "📋 Copy Token",
    copy: _0x416f0f
  }, {
    text: "🌐 Open Dashboard",
    url: _0x273514,
    useWebview: false
  }];
  await _0x99f94.sendMessage(_0x1de113, {
    text: _0x122390,
    footer: "Dashboard: " + _0x273514,
    nativeFlow: _0x4f7896
  }, {
    quoted: _0x745d19
  });
};