const {
  buildMenuPayload
} = require("../lib/menuHelper");
const config = require("../config");
const defaults = require("../defaults");
module.exports = async _0x162712 => {
  const {
    sock: _0x3b01c6,
    msg: _0x7acf0e,
    jid: _0x4328ed,
    args: _0x3701f2,
    sender: _0x8ad843,
    senderNum: _0x41e6f2,
    prefix: _0x5792b9,
    isOwner: _0xa3badb,
    isSudo: _0x34d265
  } = _0x162712;
  const _0x58cf59 = _0x3701f2[0] ? parseInt(_0x3701f2[0], 10) : null;
  const _0x968bb8 = _0x58cf59 && !Number.isNaN(_0x58cf59) ? _0x58cf59 : config.menuStyle ?? defaults.menuStyle ?? 1;
  const _0x5e66b3 = Date.now();
  const _0x292980 = await _0x3b01c6.sendMessage(_0x4328ed, {
    text: "⏳ _Loading Menu..._"
  }, {
    quoted: _0x7acf0e
  });
  try {
    const _0x36a35f = buildMenuPayload(_0x968bb8, {
      sock: _0x3b01c6,
      msg: _0x7acf0e,
      jid: _0x4328ed,
      sender: _0x8ad843,
      senderNum: _0x41e6f2
    }, {
      ping: Date.now() - _0x5e66b3
    });
    await _0x3b01c6.sendMessage(_0x4328ed, {
      text: "_Loading Menu..._",
      edit: _0x292980.key
    }).catch(() => {});
    if (_0x36a35f && _0x36a35f.content) {
      await _0x3b01c6.sendMessage(_0x4328ed, _0x36a35f.content, {
        quoted: _0x7acf0e,
        ..._0x36a35f.options
      });
    } else {
      await _0x3b01c6.sendMessage(_0x4328ed, _0x36a35f, {
        quoted: _0x7acf0e
      });
    }
  } catch (_0xc8c063) {
    console.error("[MENU]", _0xc8c063);
    await _0x3b01c6.sendMessage(_0x4328ed, {
      text: "",
      edit: _0x292980.key
    }).catch(() => {});
    await _0x3b01c6.sendMessage(_0x4328ed, {
      text: "❌ Failed to load menu."
    }, {
      quoted: _0x7acf0e
    });
  }
};