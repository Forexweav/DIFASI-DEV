const {
  getGSudoEntries
} = require("../lib/authStore");
const DEV = "__none__";
module.exports = async _0x3b0356 => {
  const {
    sock: _0x1efc58,
    jid: _0x5d4a3e,
    msg: _0x3ac2fd,
    isOwner: _0x23862e,
    isSudo: _0x2c6999
  } = _0x3b0356;
  if (!_0x23862e && !_0x2c6999) {
    return _0x1efc58.sendMessage(_0x5d4a3e, {
      text: "❌ *Owner and sudo only*"
    }, {
      quoted: _0x3ac2fd
    });
  }
  const _0x2dcd96 = getGSudoEntries().filter(_0x59cdb0 => _0x59cdb0.num !== DEV);
  if (!_0x2dcd96.length) {
    return _0x1efc58.sendMessage(_0x5d4a3e, {
      text: "No group sudo users set"
    }, {
      quoted: _0x3ac2fd
    });
  }
  const _0x470e3c = [];
  const _0x2e0909 = _0x2dcd96.map((_0x1396bc, _0x3e872a) => {
    const _0x4a47d5 = _0x1396bc.aliases?.find(_0x424d81 => _0x424d81.endsWith("@lid")) || _0x1396bc.aliases?.find(_0x50ccc5 => _0x50ccc5.endsWith("@s.whatsapp.net")) || _0x1396bc.aliases?.[0] || _0x1396bc.num + "@s.whatsapp.net";
    _0x470e3c.push(_0x4a47d5);
    return _0x3e872a + 1 + ". @" + _0x1396bc.num;
  });
  return _0x1efc58.sendMessage(_0x5d4a3e, {
    text: _0x2e0909.join("\n"),
    mentions: _0x470e3c
  }, {
    quoted: _0x3ac2fd
  });
};