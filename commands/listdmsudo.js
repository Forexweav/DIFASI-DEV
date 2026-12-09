const {
  getDMSudoEntries
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x39dcf0 => {
  const {
    sock: _0xc53949,
    jid: _0x1d06b1,
    msg: _0x11b290,
    isOwner: _0x55587d,
    isSudo: _0x4e5460
  } = _0x39dcf0;
  if (!_0x55587d && !_0x4e5460) {
    return _0xc53949.sendMessage(_0x1d06b1, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x11b290
    });
  }
  const _0x32912e = getDMSudoEntries().filter(_0x2b7349 => _0x2b7349.num !== DEV);
  if (!_0x32912e.length) {
    return _0xc53949.sendMessage(_0x1d06b1, {
      text: "No DM sudo users set"
    }, {
      quoted: _0x11b290
    });
  }
  const _0xc90cc3 = [];
  const _0x5838c5 = _0x32912e.map((_0x5d7fdf, _0x4cde70) => {
    const _0x31a95f = _0x5d7fdf.aliases?.find(_0x2d73d9 => _0x2d73d9.endsWith("@lid")) || _0x5d7fdf.aliases?.find(_0x5c6bc1 => _0x5c6bc1.endsWith("@s.whatsapp.net")) || _0x5d7fdf.aliases?.[0] || _0x5d7fdf.num + "@s.whatsapp.net";
    _0xc90cc3.push(_0x31a95f);
    return _0x4cde70 + 1 + ". @" + _0x5d7fdf.num;
  });
  return _0xc53949.sendMessage(_0x1d06b1, {
    text: _0x5838c5.join("\n"),
    mentions: _0xc90cc3
  }, {
    quoted: _0x11b290
  });
};