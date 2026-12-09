const {
  jidToNum
} = require("./utils");
const stripDevice = _0x10299d => _0x10299d ? _0x10299d.replace(/:[0-9]+@/, "@") : null;
const getLidNumber = _0x199b15 => {
  const _0x3d9112 = stripDevice(_0x199b15);
  if (_0x3d9112) {
    return _0x3d9112.split("@")[0];
  } else {
    return null;
  }
};
const resolveRealJid = async (_0x252363, _0x3851d1, _0x3a621d) => {
  const _0x5834b6 = stripDevice(_0x3851d1);
  if (!_0x5834b6) {
    return null;
  }
  if (_0x5834b6.endsWith("@s.whatsapp.net")) {
    return _0x5834b6;
  }
  if (_0x5834b6.endsWith("@lid")) {
    try {
      if (_0x252363.getJidFromLid) {
        const _0x14303a = await _0x252363.getJidFromLid(_0x5834b6);
        if (_0x14303a && _0x14303a !== _0x5834b6) {
          return stripDevice(_0x14303a);
        }
      }
    } catch (_0x34caa3) {}
    if (_0x3a621d?.endsWith("@g.us")) {
      try {
        const _0x3f12e1 = await _0x252363.groupMetadata(_0x3a621d);
        const _0x322b0a = getLidNumber(_0x5834b6);
        const _0x4cb09a = (_0x3f12e1.participants || []).find(_0x3e5021 => _0x3e5021.lid && getLidNumber(_0x3e5021.lid) === _0x322b0a);
        if (_0x4cb09a?.id) {
          return stripDevice(_0x4cb09a.id);
        }
      } catch (_0x91d9ac) {}
    }
  }
  return null;
};
const resolveTarget = async (_0x1dac18, _0x56b785, _0x159711, _0x591d2a, _0x3ce140) => {
  const _0x53d53e = jidToNum(_0x591d2a.user?.id || "");
  let _0x415acb = null;
  const _0x469d64 = _0x159711.message || {};
  for (const _0x390ee9 of Object.keys(_0x469d64)) {
    const _0x19c618 = _0x469d64[_0x390ee9]?.contextInfo?.mentionedJid || [];
    for (const _0x222428 of _0x19c618) {
      const _0x326c4f = jidToNum(_0x222428);
      if (_0x326c4f && _0x326c4f !== _0x53d53e) {
        _0x415acb = _0x222428;
        break;
      }
    }
    if (_0x415acb) {
      break;
    }
  }
  if (!_0x415acb && _0x56b785?.sender) {
    _0x415acb = _0x56b785.sender;
  }
  if (!_0x415acb && _0x1dac18?.[0]) {
    const _0x4daef7 = _0x1dac18[0].replace(/[^0-9]/g, "").trim();
    if (_0x4daef7.length >= 7) {
      try {
        if (_0x591d2a.getLIDForPhoneNumber) {
          const _0x330056 = await _0x591d2a.getLIDForPhoneNumber(_0x4daef7);
          if (_0x330056) {
            _0x415acb = _0x330056;
          }
        } else if (_0x591d2a.signalRepository?.lidMapping?.getLIDForPN) {
          const _0x2c4ff8 = await _0x591d2a.signalRepository.lidMapping.getLIDForPN(_0x4daef7 + "@s.whatsapp.net");
          if (_0x2c4ff8) {
            _0x415acb = _0x2c4ff8;
          }
        }
      } catch (_0x3e9131) {}
    }
  }
  if (!_0x415acb) {
    return {
      num: null
    };
  }
  const _0x29900c = stripDevice(_0x415acb);
  const _0x140223 = await resolveRealJid(_0x591d2a, _0x29900c, _0x3ce140);
  const _0x497715 = _0x140223 || _0x29900c;
  return {
    num: jidToNum(_0x29900c),
    jid: _0x29900c,
    realJid: _0x140223,
    displayJid: _0x497715
  };
};
module.exports = {
  resolveTarget: resolveTarget,
  resolveLid: resolveRealJid
};