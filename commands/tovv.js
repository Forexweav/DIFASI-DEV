const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const downloadVO = async (_0x17113f, _0x340366) => {
  const _0x5824e7 = await downloadContentFromMessage(_0x17113f, _0x340366);
  let _0x267593 = Buffer.from([]);
  for await (const _0x4b36a4 of _0x5824e7) {
    _0x267593 = Buffer.concat([_0x267593, _0x4b36a4]);
  }
  return _0x267593;
};
module.exports = async _0x389f96 => {
  const {
    sock: _0x474343,
    jid: _0x273d2e,
    msg: _0x2b1afe,
    quoted: _0x3f72aa,
    fromGroup: _0x58635d,
    sender: _0x522fe7
  } = _0x389f96;
  const _0x14320e = () => _0x474343.sendMessage(_0x273d2e, {
    react: {
      text: "✅",
      key: _0x2b1afe.key
    }
  });
  const _0x32f584 = () => _0x474343.sendMessage(_0x273d2e, {
    react: {
      text: "❌",
      key: _0x2b1afe.key
    }
  });
  if (!_0x3f72aa) {
    await _0x32f584();
    return _0x474343.sendMessage(_0x273d2e, {
      text: "❌ Reply to a view-once message (image/video/audio)!"
    }, {
      quoted: _0x2b1afe
    });
  }
  try {
    const _0x198725 = _0x3f72aa.message;
    const _0x5c7a26 = _0x198725?.viewOnceMessage?.message || _0x198725?.viewOnceMessageV2?.message || _0x198725?.viewOnceMessageV2Extension?.message || _0x198725;
    const _0x396b20 = _0x5c7a26?.imageMessage;
    const _0x68113c = _0x5c7a26?.videoMessage;
    const _0x2867bd = _0x5c7a26?.audioMessage;
    if (!_0x396b20 && !_0x68113c && !_0x2867bd) {
      await _0x32f584();
      return _0x474343.sendMessage(_0x273d2e, {
        text: "❌ Reply to a view-once media message!"
      }, {
        quoted: _0x2b1afe
      });
    }
    const _0x47925c = _0x3f72aa.key?.fromMe === true;
    let _0x4537a5 = _0x47925c;
    if (_0x58635d && !_0x47925c) {
      try {
        const _0x5bdaee = await _0x474343.groupMetadata(_0x273d2e);
        const _0xb46f0 = _0x5bdaee.participants.find(_0x190135 => _0x190135.id === _0x522fe7);
        const _0x2ea84b = _0xb46f0?.admin === "admin" || _0xb46f0?.admin === "superadmin";
        _0x4537a5 = _0x2ea84b;
      } catch {
        _0x4537a5 = false;
      }
    }
    let _0x227717 = false;
    if (_0x396b20) {
      const _0x5bc97e = await downloadVO(_0x396b20, "image");
      await _0x474343.sendMessage(_0x273d2e, {
        image: _0x5bc97e,
        caption: _0x396b20.caption || "",
        viewOnce: true
      }, {
        quoted: _0x2b1afe
      });
      _0x227717 = true;
    } else if (_0x68113c) {
      const _0x30a194 = await downloadVO(_0x68113c, "video");
      await _0x474343.sendMessage(_0x273d2e, {
        video: _0x30a194,
        caption: _0x68113c.caption || "",
        viewOnce: true
      }, {
        quoted: _0x2b1afe
      });
      _0x227717 = true;
    } else if (_0x2867bd) {
      const _0x1838f6 = await downloadVO(_0x2867bd, "audio");
      await _0x474343.sendMessage(_0x273d2e, {
        audio: _0x1838f6,
        mimetype: _0x2867bd.mimetype || "audio/ogg; codecs=opus",
        ptt: _0x2867bd.ptt || false,
        viewOnce: true
      }, {
        quoted: _0x2b1afe
      });
      _0x227717 = true;
    }
    if (!_0x227717) {
      await _0x32f584();
      return _0x474343.sendMessage(_0x273d2e, {
        text: "❌ Could not extract media!"
      }, {
        quoted: _0x2b1afe
      });
    }
    if (_0x4537a5) {
      try {
        await _0x474343.sendMessage(_0x273d2e, {
          delete: _0x3f72aa.key
        });
      } catch (_0x2d4c0f) {}
    }
    await _0x14320e();
  } catch (_0x128cc4) {
    await _0x32f584();
    await _0x474343.sendMessage(_0x273d2e, {
      text: "❌ Failed: " + _0x128cc4.message
    }, {
      quoted: _0x2b1afe
    });
  }
};