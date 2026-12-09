const {
  jidToNum
} = require("../utils");
const stripDevice = _0x39c97d => _0x39c97d ? _0x39c97d.replace(/:[0-9]+@/, "@") : null;
const getLidNumber = _0x30a6d3 => {
  const _0x198186 = stripDevice(_0x30a6d3);
  if (_0x198186) {
    return _0x198186.split("@")[0];
  } else {
    return null;
  }
};
const resolveRealJid = async (_0x3b1a30, _0x19644e, _0x56e801) => {
  const _0x2f9de7 = stripDevice(_0x19644e);
  if (!_0x2f9de7) {
    return null;
  }
  if (_0x2f9de7.endsWith("@s.whatsapp.net")) {
    return _0x2f9de7;
  }
  if (_0x2f9de7.endsWith("@lid")) {
    try {
      if (_0x3b1a30.getJidFromLid) {
        const _0x365384 = await _0x3b1a30.getJidFromLid(_0x2f9de7);
        if (_0x365384 && _0x365384 !== _0x2f9de7) {
          return stripDevice(_0x365384);
        }
      }
    } catch (_0x141316) {}
    if (_0x56e801?.endsWith("@g.us")) {
      try {
        const _0x2f6a59 = await _0x3b1a30.groupMetadata(_0x56e801);
        const _0x3fc948 = getLidNumber(_0x2f9de7);
        const _0x133d9a = (_0x2f6a59.participants || []).find(_0x9233c3 => _0x9233c3.lid && getLidNumber(_0x9233c3.lid) === _0x3fc948);
        if (_0x133d9a?.id) {
          return stripDevice(_0x133d9a.id);
        }
      } catch (_0x2c3959) {}
    }
  }
  return null;
};
const resolveTarget = async (_0x59d885, _0x50c9c2, _0x2ff337, _0x40b1f9, _0x393ad3) => {
  const _0x4f185b = jidToNum(_0x40b1f9.user?.id || "");
  let _0x1e533b = null;
  const _0x313f8d = _0x2ff337.message || {};
  for (const _0x1b4e76 of Object.keys(_0x313f8d)) {
    const _0x1e5f03 = _0x313f8d[_0x1b4e76]?.contextInfo?.mentionedJid || [];
    for (const _0x30a5c2 of _0x1e5f03) {
      const _0x36eef5 = jidToNum(_0x30a5c2);
      if (_0x36eef5 && _0x36eef5 !== _0x4f185b) {
        _0x1e533b = _0x30a5c2;
        break;
      }
    }
    if (_0x1e533b) {
      break;
    }
  }
  if (!_0x1e533b && _0x50c9c2?.sender) {
    _0x1e533b = _0x50c9c2.sender;
  }
  if (!_0x1e533b && _0x59d885?.[0]) {
    const _0x1877b5 = _0x59d885[0].replace(/[^0-9]/g, "").trim();
    if (_0x1877b5.length >= 7) {
      try {
        if (_0x40b1f9.getLIDForPhoneNumber) {
          const _0xdd669e = await _0x40b1f9.getLIDForPhoneNumber(_0x1877b5);
          if (_0xdd669e) {
            _0x1e533b = _0xdd669e;
          }
        } else if (_0x40b1f9.signalRepository?.lidMapping?.getLIDForPN) {
          const _0x46b31f = await _0x40b1f9.signalRepository.lidMapping.getLIDForPN(_0x1877b5 + "@s.whatsapp.net");
          if (_0x46b31f) {
            _0x1e533b = _0x46b31f;
          }
        }
      } catch (_0x3da35f) {}
    }
  }
  if (!_0x1e533b) {
    return {
      num: null
    };
  }
  const _0x52a6b5 = stripDevice(_0x1e533b);
  const _0x2a7256 = await resolveRealJid(_0x40b1f9, _0x52a6b5, _0x393ad3);
  const _0x442bf0 = _0x2a7256 || _0x52a6b5;
  return {
    num: jidToNum(_0x52a6b5),
    jid: _0x52a6b5,
    realJid: _0x2a7256,
    displayJid: _0x442bf0
  };
};
module.exports = {
  resolveTarget: resolveTarget,
  resolveLid: resolveRealJid
};