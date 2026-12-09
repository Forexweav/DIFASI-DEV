const {
  jidToNum
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
const isValidNumber = _0x42c326 => typeof _0x42c326 === "string" && /^\d{10,15}$/.test(_0x42c326);
const extractNumber = _0x5134a3 => {
  if (_0x5134a3.id && _0x5134a3.id.endsWith("@s.whatsapp.net")) {
    const _0x355513 = _0x5134a3.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x355513)) {
      return _0x355513;
    }
  }
  if (_0x5134a3.participantAlt && _0x5134a3.participantAlt.endsWith("@s.whatsapp.net")) {
    const _0x2b80c9 = _0x5134a3.participantAlt.split("@")[0].split(":")[0];
    if (isValidNumber(_0x2b80c9)) {
      return _0x2b80c9;
    }
  }
  if (_0x5134a3.phoneNumber) {
    const _0x501d58 = String(_0x5134a3.phoneNumber).replace(/[^0-9]/g, "");
    if (isValidNumber(_0x501d58)) {
      return _0x501d58;
    }
  }
  if (_0x5134a3.id && !_0x5134a3.id.includes("@lid")) {
    const _0x3d5f36 = _0x5134a3.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x3d5f36)) {
      return _0x3d5f36;
    }
  }
  return null;
};
module.exports = async _0xfa2ca5 => {
  const {
    reply: _0x559a69,
    sock: _0x1f47e3,
    jid: _0x5160c6,
    mentions: _0x4291ae,
    quoted: _0x18868b,
    isOwner: _0x5d39f4,
    isSudo: _0x5c02a8,
    fromGroup: _0x2a069f
  } = _0xfa2ca5;
  if (!_0x5d39f4 && !_0x5c02a8) {
    return _0x559a69("❌ Only owner and sudo users can use this command!");
  }
  let _0x1bbf20 = _0x4291ae?.[0] || null;
  if (!_0x1bbf20 && _0x18868b?.sender) {
    _0x1bbf20 = _0x18868b.sender;
  }
  if (!_0x1bbf20) {
    return _0x559a69("❌ Mention or reply to someone to block!\n_Example: .block @user_");
  }
  let _0x530a7f = null;
  let _0x36e23a = _0x1bbf20;
  try {
    if (!_0x2a069f && _0x18868b) {
      const _0x5904d4 = _0x18868b.key?.remoteJidAlt || _0x18868b.remoteJidAlt;
      if (_0x5904d4 && _0x5904d4.endsWith("@s.whatsapp.net")) {
        _0x36e23a = _0x5904d4;
        _0x530a7f = jidToNum(_0x5904d4);
      }
    }
    if (!_0x530a7f && (_0x2a069f || _0x1bbf20.endsWith("@lid"))) {
      if (_0x2a069f) {
        const _0x50a470 = await _0x1f47e3.groupMetadata(_0x5160c6);
        const _0x244681 = jidToNum(_0x1bbf20);
        const _0xbeb951 = _0x50a470.participants.find(_0x34e03f => _0x34e03f.id === _0x1bbf20 || _0x34e03f.lid === _0x1bbf20 || jidToNum(_0x34e03f.lid) === _0x244681 || jidToNum(_0x34e03f.id) === _0x244681);
        if (_0xbeb951) {
          _0x530a7f = extractNumber(_0xbeb951);
        }
      }
      if (!_0x530a7f && _0x1bbf20.endsWith("@lid")) {
        try {
          const _0x5aab62 = await _0x1f47e3.getJidFromLid(_0x1bbf20);
          if (_0x5aab62) {
            _0x530a7f = jidToNum(_0x5aab62);
          }
        } catch (_0x144dd3) {}
      }
    }
    if (_0x530a7f) {
      _0x36e23a = _0x530a7f + "@s.whatsapp.net";
    }
    const _0x5ebe40 = _0x530a7f || jidToNum(_0x36e23a);
    await _0x1f47e3.updateBlockStatus(_0x36e23a, "block");
    const _0x48482d = "🚫 *USER BLOCKED*\n" + ("👤 @" + _0x5ebe40 + " has been blocked\n");
    if (!_0x2a069f) {
      const _0x4afceb = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
      await _0x1f47e3.sendMessage(_0x4afceb, {
        text: _0x48482d,
        mentions: [_0x36e23a]
      });
    } else {
      await _0x559a69({
        text: _0x48482d,
        mentions: [_0x36e23a]
      });
    }
  } catch (_0x44f786) {
    try {
      if (_0x1bbf20.endsWith("@lid") && _0x36e23a !== _0x1bbf20) {
        await _0x1f47e3.updateBlockStatus(_0x1bbf20, "block");
        return _0x559a69("✅ User blocked successfully (via LID).");
      }
    } catch (_0x37b1ca) {}
    return _0x559a69("❌ Failed to block: " + _0x44f786.message);
  }
};