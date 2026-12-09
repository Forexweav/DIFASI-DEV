'use strict';

const {
  parsePhoneNumber
} = require("awesome-phonenumber");
const {
  resolveTarget
} = require("../lib/resolveTarget");
const getFlag = _0x2013ef => {
  if (!_0x2013ef || _0x2013ef === "Unknown" || _0x2013ef.length !== 2) {
    return "🌐";
  }
  return _0x2013ef.toUpperCase().replace(/./g, _0x3b1a34 => String.fromCodePoint(127397 + _0x3b1a34.charCodeAt()));
};
const getCountryName = _0x1bf015 => {
  if (!_0x1bf015 || _0x1bf015 === "Unknown") {
    return "Unknown";
  }
  try {
    return new Intl.DisplayNames(["en"], {
      type: "region"
    }).of(_0x1bf015) || _0x1bf015;
  } catch (_0x40583e) {
    return _0x1bf015;
  }
};
const isValidNumber = _0x3938cb => typeof _0x3938cb === "string" && /^\d{10,15}$/.test(_0x3938cb);
const extractNumberFromParticipant = _0x523bd8 => {
  if (_0x523bd8.id && _0x523bd8.id.endsWith("@s.whatsapp.net")) {
    const _0x1b55eb = _0x523bd8.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x1b55eb)) {
      return _0x1b55eb;
    }
  }
  if (_0x523bd8.participantAlt && _0x523bd8.participantAlt.endsWith("@s.whatsapp.net")) {
    const _0xe53d54 = _0x523bd8.participantAlt.split("@")[0].split(":")[0];
    if (isValidNumber(_0xe53d54)) {
      return _0xe53d54;
    }
  }
  if (_0x523bd8.phoneNumber) {
    const _0xab3b1 = String(_0x523bd8.phoneNumber).replace(/[^0-9]/g, "");
    if (isValidNumber(_0xab3b1)) {
      return _0xab3b1;
    }
  }
  if (_0x523bd8.id && !_0x523bd8.id.includes("@lid")) {
    const _0x468dc4 = _0x523bd8.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x468dc4)) {
      return _0x468dc4;
    }
  }
  return null;
};
module.exports = async _0x434f8e => {
  const {
    sock: _0x2d0c96,
    msg: _0x32ede5,
    jid: _0x24d8e0,
    args: _0x54187b,
    reply: _0x58dbd8,
    react: _0x3e6b59,
    quoted: _0x2df6dd,
    prefix: _0x54e2ea,
    command: _0x2b7f0d
  } = _0x434f8e;
  const _0x42e1e6 = _0x54e2ea === "none" || _0x54e2ea === "" || _0x54e2ea == null ? "" : _0x54e2ea;
  const _0x214999 = "" + _0x42e1e6 + _0x2b7f0d;
  let _0x23bc57 = null;
  let _0x2a1ad4 = null;
  let _0x2aa988 = null;
  let _0x533908 = null;
  const _0x1f60e9 = await resolveTarget(_0x54187b, _0x2df6dd, _0x32ede5, _0x2d0c96, _0x24d8e0);
  if (_0x1f60e9 && _0x1f60e9.jid) {
    _0x2a1ad4 = _0x1f60e9.jid;
    _0x2aa988 = _0x1f60e9.displayJid || _0x1f60e9.jid;
    _0x533908 = _0x1f60e9.num;
    if (_0x24d8e0.endsWith("@g.us")) {
      try {
        const _0x2c971c = await _0x2d0c96.groupMetadata(_0x24d8e0);
        const _0xf879cf = _0x2a1ad4.split("@")[0];
        const _0xb5c93c = (_0x2c971c.participants || []).find(_0x4e6a0b => _0x4e6a0b.id === _0x2a1ad4 || _0x4e6a0b.lid && _0x4e6a0b.lid.split("@")[0] === _0xf879cf);
        if (_0xb5c93c) {
          const _0x582d0e = extractNumberFromParticipant(_0xb5c93c);
          if (_0x582d0e) {
            _0x23bc57 = "+" + _0x582d0e;
          }
        }
      } catch (_0x468dd8) {}
    }
    if (!_0x23bc57 && _0x1f60e9.num) {
      _0x23bc57 = "+" + _0x1f60e9.num;
    }
  } else if (_0x54187b[0] && /^\+?[0-9]+$/.test(_0x54187b[0])) {
    _0x23bc57 = _0x54187b.join("").replace(/\s+/g, "");
    _0x533908 = _0x23bc57.replace(/[^0-9]/g, "");
  }
  if (!_0x23bc57) {
    return _0x58dbd8("📞 *Phone Number Info*\n\nUsage:\n`" + _0x214999 + " <number>`\n`" + _0x214999 + "` (Reply to a message)\n`" + _0x214999 + " @user (Tag someone)");
  }
  await _0x3e6b59("🔍");
  const _0xcbb3ed = parsePhoneNumber(_0x23bc57);
  if (!_0xcbb3ed.valid) {
    await _0x3e6b59("❌");
    return _0x58dbd8("❌ Invalid phone number format.");
  }
  const _0x3d1dea = _0xcbb3ed.regionCode || "Unknown";
  const _0x5d739e = getCountryName(_0x3d1dea);
  const _0x17b083 = getFlag(_0x3d1dea);
  const _0x2c9dad = _0xcbb3ed.number?.international || _0x23bc57;
  const _0x4cd350 = _0xcbb3ed.number?.national || _0x23bc57;
  let _0x3b5d3e = "Unknown";
  if (_0xcbb3ed.typeIsMobile) {
    _0x3b5d3e = "Mobile (📱)";
  } else if (_0xcbb3ed.typeIsFixedLine) {
    _0x3b5d3e = "Fixed Line (☎️)";
  } else if (_0xcbb3ed.type) {
    _0x3b5d3e = _0xcbb3ed.type.charAt(0).toUpperCase() + _0xcbb3ed.type.slice(1);
  }
  let _0x4ac0c9 = "📞 *NUMBER LOOKUP*\n\n";
  if (_0x533908 && _0x2aa988) {
    _0x4ac0c9 += "👤 *WhatsApp:* @" + _0x533908 + "\n";
  }
  _0x4ac0c9 += "🔢 *Input:* `" + _0x23bc57 + "`\n" + ("🌍 *Region:* " + _0x17b083 + " " + _0x5d739e + " (" + _0x3d1dea + ")\n") + ("📱 *Type:* " + _0x3b5d3e + "\n\n") + "*Formats:*\n" + ("├ International: `" + _0x2c9dad + "`\n") + ("└ National: `" + _0x4cd350 + "`");
  await _0x3e6b59("✅");
  const _0x2bf949 = {
    text: _0x4ac0c9
  };
  if (_0x2aa988) {
    _0x2bf949.mentions = [_0x2aa988];
  }
  return _0x2d0c96.sendMessage(_0x24d8e0, _0x2bf949, {
    quoted: _0x32ede5
  });
};