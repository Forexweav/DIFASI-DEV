'use strict';

const config = require("../config");
const defaults = require("../defaults");
const REACT_START = "⌛";
const REACT_DONE = "✅";
const REACT_FAIL = "❌";
const isValidNumber = _0x4eb54e => typeof _0x4eb54e === "string" && /^\d{10,15}$/.test(_0x4eb54e);
const extractNumber = _0x1abb36 => {
  if (_0x1abb36.id && _0x1abb36.id.endsWith("@s.whatsapp.net")) {
    const _0x46096e = _0x1abb36.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x46096e)) {
      return _0x46096e;
    }
  }
  if (_0x1abb36.participantAlt && _0x1abb36.participantAlt.endsWith("@s.whatsapp.net")) {
    const _0x52ecb4 = _0x1abb36.participantAlt.split("@")[0].split(":")[0];
    if (isValidNumber(_0x52ecb4)) {
      return _0x52ecb4;
    }
  }
  if (_0x1abb36.phoneNumber) {
    const _0x1b2b1c = String(_0x1abb36.phoneNumber).replace(/[^0-9]/g, "");
    if (isValidNumber(_0x1b2b1c)) {
      return _0x1b2b1c;
    }
  }
  if (_0x1abb36.id && !_0x1abb36.id.includes("@lid")) {
    const _0x18181e = _0x1abb36.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x18181e)) {
      return _0x18181e;
    }
  }
  return null;
};
const extractName = _0x460b0a => {
  const _0x28bf00 = _0x460b0a.notify || _0x460b0a.name || null;
  if (!_0x28bf00) {
    return null;
  }
  const _0x4a47e6 = String(_0x28bf00).trim();
  if (_0x4a47e6.length > 0) {
    return _0x4a47e6;
  } else {
    return null;
  }
};
const sanitizeFilename = _0x1b1401 => String(_0x1b1401).replace(/[^a-zA-Z0-9\-_\s]/g, "").trim().replace(/\s+/g, "_") || "Group";
module.exports = async _0x580b61 => {
  const {
    sock: _0x39f75a,
    msg: _0x15e7a5,
    jid: _0x4d27d9,
    reply: _0x56494f,
    isOwner: _0x2f889e,
    isSudo: _0x1283a1,
    fromGroup: _0xd29e2a
  } = _0x580b61;
  if (!_0x2f889e && !_0x1283a1) {
    return _0x56494f("This command is restricted to Owner and Sudo users.");
  }
  if (!_0xd29e2a) {
    return _0x56494f("This command can only be used inside a WhatsApp group.");
  }
  await _0x39f75a.sendMessage(_0x4d27d9, {
    react: {
      text: REACT_START,
      key: _0x15e7a5.key
    }
  }).catch(() => {});
  try {
    const _0x2671a5 = config.botName || defaults.botName || "DIFASI BOT";
    const _0x321004 = await _0x39f75a.groupMetadata(_0x4d27d9);
    const _0x3e449f = _0x321004.participants || [];
    if (!_0x3e449f.length) {
      await _0x39f75a.sendMessage(_0x4d27d9, {
        react: {
          text: REACT_FAIL,
          key: _0x15e7a5.key
        }
      }).catch(() => {});
      return _0x56494f("No participants found in this group.");
    }
    const _0x373833 = [];
    let _0x5151e0 = 0;
    let _0x5a194d = 1;
    for (const _0x4b219b of _0x3e449f) {
      const _0x379d27 = extractNumber(_0x4b219b);
      if (!_0x379d27) {
        _0x5151e0++;
        continue;
      }
      const _0x4ada9a = extractName(_0x4b219b);
      const _0xd96f28 = _0x4ada9a || _0x2671a5 + " " + _0x5a194d;
      _0x373833.push({
        number: _0x379d27,
        name: _0xd96f28
      });
      _0x5a194d++;
    }
    if (!_0x373833.length) {
      await _0x39f75a.sendMessage(_0x4d27d9, {
        react: {
          text: REACT_FAIL,
          key: _0x15e7a5.key
        }
      }).catch(() => {});
      return _0x56494f("No resolvable phone numbers found in this group.");
    }
    _0x373833.sort((_0x303586, _0x1fcdc3) => _0x303586.number.localeCompare(_0x1fcdc3.number, "en", {
      numeric: true
    }));
    let _0x3902f1 = "";
    for (const _0x1fa55a of _0x373833) {
      _0x3902f1 += "BEGIN:VCARD\r\n";
      _0x3902f1 += "VERSION:3.0\r\n";
      _0x3902f1 += "FN:" + _0x1fa55a.name + "\r\n";
      _0x3902f1 += "N:" + _0x1fa55a.name + ";;;;\r\n";
      _0x3902f1 += "TEL;type=CELL;type=VOICE;waid=" + _0x1fa55a.number + ":+" + _0x1fa55a.number + "\r\n";
      _0x3902f1 += "END:VCARD\r\n";
    }
    const _0x121447 = sanitizeFilename(_0x321004.subject || "Group");
    const _0x22e310 = _0x121447 + "_contacts.vcf";
    await _0x39f75a.sendMessage(_0x4d27d9, {
      document: Buffer.from(_0x3902f1, "utf8"),
      mimetype: "text/x-vcard",
      fileName: _0x22e310
    }, {
      quoted: _0x15e7a5
    });
    await _0x39f75a.sendMessage(_0x4d27d9, {
      react: {
        text: REACT_DONE,
        key: _0x15e7a5.key
      }
    }).catch(() => {});
    const _0x5b2581 = _0x5151e0 > 0 ? "\nSkipped: " + _0x5151e0 + " (no number available)" : "";
    await _0x56494f("*VCF Generated*\n\nFile: " + _0x22e310 + "\nCount: " + _0x373833.length + "/" + _0x3e449f.length + " participants" + _0x5b2581);
  } catch (_0x2ec29f) {
    console.error("[VCF]", _0x2ec29f.message);
    await _0x39f75a.sendMessage(_0x4d27d9, {
      react: {
        text: REACT_FAIL,
        key: _0x15e7a5.key
      }
    }).catch(() => {});
    await _0x56494f("Failed to generate VCF: " + _0x2ec29f.message);
  }
};