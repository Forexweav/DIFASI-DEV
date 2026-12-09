'use strict';

const config = require("../config");
const defaults = require("../defaults");
const REACT_START = "⌛";
const REACT_DONE = "✅";
const REACT_FAIL = "❌";
const isValidNumber = _0x1d5468 => typeof _0x1d5468 === "string" && /^\d{10,15}$/.test(_0x1d5468);
const extractNumber = _0x36d728 => {
  if (_0x36d728.id && _0x36d728.id.endsWith("@s.whatsapp.net")) {
    const _0x56d53c = _0x36d728.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x56d53c)) {
      return _0x56d53c;
    }
  }
  if (_0x36d728.participantAlt && _0x36d728.participantAlt.endsWith("@s.whatsapp.net")) {
    const _0x4d4391 = _0x36d728.participantAlt.split("@")[0].split(":")[0];
    if (isValidNumber(_0x4d4391)) {
      return _0x4d4391;
    }
  }
  if (_0x36d728.phoneNumber) {
    const _0x578859 = String(_0x36d728.phoneNumber).replace(/[^0-9]/g, "");
    if (isValidNumber(_0x578859)) {
      return _0x578859;
    }
  }
  if (_0x36d728.id && !_0x36d728.id.includes("@lid")) {
    const _0x53765c = _0x36d728.id.split("@")[0].split(":")[0];
    if (isValidNumber(_0x53765c)) {
      return _0x53765c;
    }
  }
  return null;
};
const extractLid = _0x5632d5 => {
  const _0x5585d8 = (_0x5632d5.id && _0x5632d5.id.endsWith("@lid") ? _0x5632d5.id : null) || (_0x5632d5.participantAlt && _0x5632d5.participantAlt.endsWith("@lid") ? _0x5632d5.participantAlt : null);
  if (!_0x5585d8) {
    return null;
  }
  const _0x478302 = _0x5585d8.split("@")[0].split(":")[0];
  if (!/^\d{10,}$/.test(_0x478302)) {
    return null;
  }
  return {
    numeric: _0x478302,
    jid: _0x478302 + "@lid"
  };
};
const extractName = _0x4a0631 => {
  const _0x56ac7c = _0x4a0631.notify || _0x4a0631.name || null;
  if (!_0x56ac7c) {
    return null;
  }
  const _0x4a835d = String(_0x56ac7c).trim();
  if (_0x4a835d.length > 0) {
    return _0x4a835d;
  } else {
    return null;
  }
};
module.exports = async _0x2756c2 => {
  const {
    sock: _0x260f49,
    msg: _0x3c16ea,
    jid: _0x28f93f,
    reply: _0x55c26e,
    isOwner: _0x4b1bcf,
    isSudo: _0x5b4c48,
    fromGroup: _0xe51a0e
  } = _0x2756c2;
  if (!_0x4b1bcf && !_0x5b4c48) {
    return _0x55c26e("This command is restricted to Owner and Sudo users.");
  }
  if (!_0xe51a0e) {
    return _0x55c26e("This command can only be used inside a WhatsApp group.");
  }
  await _0x260f49.sendMessage(_0x28f93f, {
    react: {
      text: REACT_START,
      key: _0x3c16ea.key
    }
  }).catch(() => {});
  try {
    const _0x18334d = config.botName || defaults.botName || "DIFASI BOT";
    const _0x443510 = await _0x260f49.groupMetadata(_0x28f93f);
    const _0x1b4985 = _0x443510.participants || [];
    if (!_0x1b4985.length) {
      await _0x260f49.sendMessage(_0x28f93f, {
        react: {
          text: REACT_FAIL,
          key: _0x3c16ea.key
        }
      }).catch(() => {});
      return _0x55c26e("No participants found in this group.");
    }
    const _0xfecd29 = [];
    const _0x23cdb4 = [];
    const _0x496db0 = [];
    let _0x51c82d = 1;
    for (const _0x217620 of _0x1b4985) {
      const _0x4e9275 = extractName(_0x217620);
      const _0x29c80e = extractNumber(_0x217620);
      if (_0x29c80e) {
        const _0x47ff88 = _0x4e9275 || _0x18334d + " " + _0x51c82d;
        _0xfecd29.push({
          number: _0x29c80e,
          name: _0x47ff88
        });
        _0x51c82d++;
        continue;
      }
      const _0x117399 = extractLid(_0x217620);
      if (_0x117399) {
        const _0x3063f4 = _0x4e9275 || null;
        _0x23cdb4.push({
          numeric: _0x117399.numeric,
          jid: _0x117399.jid,
          name: _0x3063f4
        });
        _0x496db0.push(_0x117399.jid);
        _0x51c82d++;
      }
    }
    if (!_0xfecd29.length && !_0x23cdb4.length) {
      await _0x260f49.sendMessage(_0x28f93f, {
        react: {
          text: REACT_FAIL,
          key: _0x3c16ea.key
        }
      }).catch(() => {});
      return _0x55c26e("No resolvable participants found in this group.");
    }
    _0xfecd29.sort((_0x50a045, _0x51f438) => _0x50a045.number.localeCompare(_0x51f438.number, "en", {
      numeric: true
    }));
    let _0xe63294 = "Group Contact List\n";
    _0xe63294 += "Group: " + (_0x443510.subject || "Unknown") + "\n";
    _0xe63294 += "Count: " + (_0xfecd29.length + _0x23cdb4.length) + "/" + _0x1b4985.length + " participants\n";
    _0xe63294 += "─────────────────────\n";
    if (_0xfecd29.length) {
      _0xe63294 += "\nNumbers (" + _0xfecd29.length + "):\n";
      _0xe63294 += _0xfecd29.map(_0xbae23d => "+" + _0xbae23d.number + "  " + _0xbae23d.name).join("\n");
    }
    if (_0x23cdb4.length) {
      _0xe63294 += "\n\nFailed - No number (" + _0x23cdb4.length + "):\n";
      _0xe63294 += _0x23cdb4.map(_0xe6266d => {
        const _0x2711c0 = _0xe6266d.name ? "  " + _0xe6266d.name : "";
        return "@" + _0xe6266d.numeric + _0x2711c0;
      }).join("\n");
    }
    const _0x49a6a1 = 3500;
    if (_0xe63294.length > _0x49a6a1) {
      let _0x338492 = 0;
      let _0x4f7aac = 0;
      while (_0x338492 < _0xe63294.length) {
        const _0x513547 = _0xe63294.slice(_0x338492, _0x338492 + _0x49a6a1);
        _0x338492 += _0x49a6a1;
        _0x4f7aac++;
        const _0x4b0993 = _0x4f7aac === 1;
        await _0x260f49.sendMessage(_0x28f93f, {
          text: _0x4b0993 ? _0x513547 : "_(continued " + _0x4f7aac + ")_\n" + _0x513547,
          mentions: _0x4b0993 ? _0x496db0 : []
        }, _0x4b0993 ? {
          quoted: _0x3c16ea
        } : {});
      }
    } else {
      await _0x260f49.sendMessage(_0x28f93f, {
        text: _0xe63294,
        mentions: _0x496db0
      }, {
        quoted: _0x3c16ea
      });
    }
    await _0x260f49.sendMessage(_0x28f93f, {
      react: {
        text: REACT_DONE,
        key: _0x3c16ea.key
      }
    }).catch(() => {});
  } catch (_0x561f31) {
    console.error("[VCFList]", _0x561f31.message);
    await _0x260f49.sendMessage(_0x28f93f, {
      react: {
        text: REACT_FAIL,
        key: _0x3c16ea.key
      }
    }).catch(() => {});
    await _0x55c26e("Failed to generate list: " + _0x561f31.message);
  }
};