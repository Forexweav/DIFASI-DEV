const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const downloadVO = async (_0xa422e3, _0x2a9af5) => {
  const _0xc7ef35 = await downloadContentFromMessage(_0xa422e3, _0x2a9af5);
  let _0x5254f1 = Buffer.from([]);
  for await (const _0x4e2a8d of _0xc7ef35) {
    _0x5254f1 = Buffer.concat([_0x5254f1, _0x4e2a8d]);
  }
  return _0x5254f1;
};
module.exports = async _0x247750 => {
  const {
    sock: _0x4cc60d,
    jid: _0x288415,
    msg: _0x15f396,
    quoted: _0x119b86,
    fromGroup: _0x2ce755,
    sender: _0x46419e,
    isSudo: _0x5a45d4
  } = _0x247750;
  const _0x677151 = _0x237c98 => _0x4cc60d.sendMessage(_0x288415, {
    react: {
      text: _0x237c98,
      key: _0x15f396.key
    }
  });
  if (!_0x119b86) {
    await _0x677151("❌");
    return _0x4cc60d.sendMessage(_0x288415, {
      text: "❌ Reply to a view-once message (image/video/audio)!"
    }, {
      quoted: _0x15f396
    });
  }
  try {
    const _0x46c1ce = _0x119b86.message;
    const _0x41f2af = _0x46c1ce?.viewOnceMessage?.message || _0x46c1ce?.viewOnceMessageV2?.message || _0x46c1ce?.viewOnceMessageV2Extension?.message || _0x46c1ce;
    const _0x3fea37 = _0x41f2af?.imageMessage;
    const _0x26984e = _0x41f2af?.videoMessage;
    const _0x5a94de = _0x41f2af?.audioMessage;
    if (!_0x3fea37 && !_0x26984e && !_0x5a94de) {
      await _0x677151("❌");
      return _0x4cc60d.sendMessage(_0x288415, {
        text: "❌ Reply to a view-once media message!"
      }, {
        quoted: _0x15f396
      });
    }
    const _0x2ab7f6 = _0x119b86.key?.fromMe === true;
    let _0x8db045 = _0x2ab7f6;
    if (_0x2ce755 && !_0x2ab7f6) {
      try {
        const _0xe3e216 = await _0x4cc60d.groupMetadata(_0x288415);
        const _0xc24f4d = _0xe3e216.participants.find(_0x1473a4 => _0x1473a4.id === _0x46419e);
        const _0x3f26b = _0xc24f4d?.admin === "admin" || _0xc24f4d?.admin === "superadmin";
        _0x8db045 = _0x3f26b;
      } catch {
        _0x8db045 = false;
      }
    }
    let _0x4ce71d = false;
    if (_0x3fea37) {
      const _0x2715cb = await downloadVO(_0x3fea37, "image");
      await _0x4cc60d.sendMessage(_0x288415, {
        image: _0x2715cb,
        caption: _0x3fea37.caption || "",
        viewOnce: true
      }, {
        quoted: _0x15f396
      });
      _0x4ce71d = true;
    } else if (_0x26984e) {
      const _0x14634b = await downloadVO(_0x26984e, "video");
      await _0x4cc60d.sendMessage(_0x288415, {
        video: _0x14634b,
        caption: _0x26984e.caption || "",
        viewOnce: true
      }, {
        quoted: _0x15f396
      });
      _0x4ce71d = true;
    } else if (_0x5a94de) {
      const _0x5ed3a3 = await downloadVO(_0x5a94de, "audio");
      await _0x4cc60d.sendMessage(_0x288415, {
        audio: _0x5ed3a3,
        mimetype: _0x5a94de.mimetype || "audio/ogg; codecs=opus",
        ptt: _0x5a94de.ptt || false,
        viewOnce: true
      }, {
        quoted: _0x15f396
      });
      _0x4ce71d = true;
    }
    if (!_0x4ce71d) {
      await _0x677151("❌");
      return _0x4cc60d.sendMessage(_0x288415, {
        text: "❌ Could not extract media!"
      }, {
        quoted: _0x15f396
      });
    }
    if (_0x8db045) {
      try {
        await _0x4cc60d.sendMessage(_0x288415, {
          delete: _0x119b86.key
        });
        await _0x677151("✅");
      } catch (_0x479c63) {
        await _0x677151("✅");
      }
    } else {
      await _0x677151("❎");
    }
  } catch (_0x3d6cbd) {
    await _0x677151("❌");
    await _0x4cc60d.sendMessage(_0x288415, {
      text: "❌ Failed: " + _0x3d6cbd.message
    }, {
      quoted: _0x15f396
    });
  }
};