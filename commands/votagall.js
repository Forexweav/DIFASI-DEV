'use strict';

const {
  downloadMediaMessage
} = require("@whiskeysockets/baileys");
function mediaSourceFor(_0x348a75) {
  const {
    msg: _0x2147c3,
    jid: _0x25d024,
    quoted: _0x2cedad,
    target: _0x16c547
  } = _0x348a75;
  if (!_0x2cedad?.message) {
    return null;
  }
  if (_0x2cedad.synthetic) {
    return {
      key: _0x2147c3.key,
      message: _0x2147c3.message
    };
  }
  return {
    key: {
      remoteJid: _0x2cedad.sender || _0x16c547 || _0x25d024,
      id: _0x2cedad.stanzaId,
      fromMe: false
    },
    message: _0x2cedad.message
  };
}
function displayPrefix(_0xc60365) {
  if (_0xc60365 === "none" || _0xc60365 === "" || _0xc60365 == null) {
    return "";
  } else {
    return _0xc60365;
  }
}
async function sendViewOnceTag(_0x2b9070, _0x2048a3) {
  const {
    sock: _0x247a9a,
    msg: _0x46183e,
    jid: _0x2f82b8,
    fromGroup: _0x3866ae,
    isSudo: _0x46e967,
    args: _0x47f251,
    quoted: _0x19a7e9,
    reply: _0x5bd669,
    react: _0x542cda,
    prefix: _0x2ad79d,
    command: _0x216f23
  } = _0x2b9070;
  const _0xce4e32 = displayPrefix(_0x2ad79d);
  const _0xc360 = "" + _0xce4e32 + _0x216f23;
  const _0x4c1081 = _0xd054f8 => "" + _0xce4e32 + _0xd054f8;
  let _0x5ab9d6 = _0x2f82b8;
  let _0x3ab1cf = [..._0x47f251];
  if (!_0x3866ae) {
    const _0x18fa01 = _0x47f251[0] || "";
    if (/^\d{10,}@g\.us$/.test(_0x18fa01)) {
      _0x5ab9d6 = _0x18fa01;
      _0x3ab1cf = _0x47f251.slice(1);
    } else {
      return _0x5bd669("❌ *DM usage requires a group JID.*\n\n" + ("• `" + _0xc360 + " <groupJid> [caption]`\n") + ("• `" + _0x4c1081("voadmin") + " <groupJid> [caption]`\n") + ("• `" + _0x4c1081("vomem") + " <groupJid> [caption]`\n\n") + ("💡 Get group JIDs with `" + _0xce4e32 + "alljid`"));
    }
  }
  if (!_0x5ab9d6.endsWith("@g.us")) {
    return _0x5bd669("❌ Invalid group JID.");
  }
  if (!_0x46e967) {
    return _0x5bd669("❌ Only sudo/owner can use this command!");
  }
  if (!_0x19a7e9?.message) {
    return _0x5bd669("❌ *Reply to an image or video, or attach one with this command as caption.*\n\n" + ("• In group: `" + _0xc360 + " [caption]`\n") + ("• In DM:    `" + _0xc360 + " <groupJid> [caption]`\n\n") + "_Attach image/video directly with the command as caption, or reply to one._");
  }
  const _0x275539 = Object.keys(_0x19a7e9.message)[0];
  if (_0x275539 !== "imageMessage" && _0x275539 !== "videoMessage") {
    return _0x5bd669("❌ Only image or video can be sent as view-once.");
  }
  let _0x4e34dd;
  try {
    _0x4e34dd = await _0x247a9a.groupMetadata(_0x5ab9d6);
  } catch (_0x30e24a) {
    return _0x5bd669("❌ Failed to fetch group metadata: " + _0x30e24a.message);
  }
  const _0x4d297c = _0x4e34dd.participants || [];
  let _0x4d2e33 = [];
  if (_0x2048a3 === "all") {
    _0x4d2e33 = _0x4d297c.map(_0x5b7748 => _0x5b7748.id);
  } else if (_0x2048a3 === "admins") {
    _0x4d2e33 = _0x4d297c.filter(_0x234395 => _0x234395.admin === "admin" || _0x234395.admin === "superadmin").map(_0x39115e => _0x39115e.id);
  } else if (_0x2048a3 === "members") {
    _0x4d2e33 = _0x4d297c.filter(_0x11f98f => !_0x11f98f.admin).map(_0x283240 => _0x283240.id);
  }
  if (!_0x4d2e33.length) {
    return _0x5bd669("❌ No target members found.");
  }
  const _0x340b4a = mediaSourceFor({
    ..._0x2b9070,
    target: _0x5ab9d6
  });
  if (!_0x340b4a) {
    return _0x5bd669("❌ Could not find media to send.");
  }
  let _0x16242c;
  try {
    _0x16242c = await downloadMediaMessage(_0x340b4a, "buffer", {}, {
      logger: _0x247a9a.logger || console,
      reuploadRequest: _0x247a9a.updateMediaMessage
    });
  } catch (_0x3019f0) {
    return _0x5bd669("❌ Failed to download media: " + _0x3019f0.message);
  }
  if (!_0x16242c || _0x16242c.length === 0) {
    return _0x5bd669("❌ Downloaded media buffer is empty.");
  }
  const _0x49ccbb = _0x3ab1cf.join(" ").trim();
  const _0x4c7a6e = !_0x19a7e9.synthetic ? _0x19a7e9.message[_0x275539]?.caption || "" : "";
  const _0x4c1f6f = _0x49ccbb || _0x4c7a6e;
  const _0x95bf65 = {
    viewOnce: true,
    contextInfo: {
      mentionedJid: _0x4d2e33
    }
  };
  if (_0x4c1f6f) {
    _0x95bf65.caption = _0x4c1f6f;
  }
  if (_0x275539 === "imageMessage") {
    _0x95bf65.image = _0x16242c;
    _0x95bf65.mimetype = _0x19a7e9.message.imageMessage?.mimetype || "image/jpeg";
  } else {
    _0x95bf65.video = _0x16242c;
    _0x95bf65.mimetype = _0x19a7e9.message.videoMessage?.mimetype || "video/mp4";
  }
  try {
    await _0x247a9a.sendMessage(_0x5ab9d6, _0x95bf65);
  } catch (_0x2705c9) {
    return _0x5bd669("❌ Failed to send view-once: " + _0x2705c9.message);
  }
  if (_0x3866ae) {
    await _0x542cda("✅");
    setTimeout(() => _0x247a9a.sendMessage(_0x2f82b8, {
      react: {
        text: "",
        key: _0x46183e.key
      }
    }).catch(() => {}), 3000);
  } else {
    return _0x5bd669("✅ View-once sent to " + _0x5ab9d6 + " mentioning " + _0x4d2e33.length + " " + _0x2048a3 + " member(s).");
  }
}
module.exports = async _0x722ca5 => sendViewOnceTag(_0x722ca5, "all");
module.exports.sendViewOnceTag = sendViewOnceTag;