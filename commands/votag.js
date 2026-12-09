'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const downloadVO = async (_0x5d2fe5, _0x5b1222) => {
  const _0x19e7ec = await downloadContentFromMessage(_0x5d2fe5, _0x5b1222);
  let _0x51d231 = Buffer.from([]);
  for await (const _0x5c32bf of _0x19e7ec) {
    _0x51d231 = Buffer.concat([_0x51d231, _0x5c32bf]);
  }
  return _0x51d231;
};
module.exports = async _0x59b5ca => {
  const {
    sock: _0x5be67c,
    msg: _0x1b2fc3,
    jid: _0x16aa54,
    args: _0x2d1d65,
    quoted: _0x1c53cb,
    reply: _0x55c87e,
    react: _0x4ebdfa,
    command: _0x200225,
    isSudo: _0x5242ab,
    isOwner: _0x13ffff,
    prefix: _0xbfcf57,
    fromGroup: _0x327815
  } = _0x59b5ca;
  const _0x14040c = _0xbfcf57 === "none" || _0xbfcf57 === "" || _0xbfcf57 == null ? "" : _0xbfcf57;
  const _0x3d6af0 = "" + _0x14040c + _0x200225;
  if (!_0x5242ab && !_0x13ffff) {
    return _0x55c87e("❌ Only Owner or Sudo can use this command!");
  }
  if (!_0x1c53cb || !_0x1c53cb.message) {
    return _0x55c87e("🎬 *" + _0x200225.toUpperCase() + "*\n\n" + ("Reply to an image, video, or audio with `" + _0x3d6af0 + "` to send it as view-once with hidden tags.\n\n") + "*Usage:*\n" + ("`" + _0x3d6af0 + "` — current group\n") + ("`" + _0x3d6af0 + " 120363xxx@g.us [caption]` — another group"));
  }
  let _0x422710 = _0x16aa54;
  let _0x3481ec = [..._0x2d1d65];
  if (_0x2d1d65[0] && /@g\.us$/.test(_0x2d1d65[0])) {
    _0x422710 = _0x2d1d65[0];
    _0x3481ec = _0x2d1d65.slice(1);
  }
  if (!_0x422710.endsWith("@g.us")) {
    return _0x55c87e("❌ Must be used in a group or provide a valid group JID.");
  }
  const _0x3d7c2a = _0x3481ec.join(" ").trim();
  const _0x5573cb = _0x1c53cb.message;
  const _0x3c2b92 = _0x5573cb?.viewOnceMessage?.message || _0x5573cb?.viewOnceMessageV2?.message || _0x5573cb?.viewOnceMessageV2Extension?.message || _0x5573cb?.ephemeralMessage?.message || _0x5573cb;
  const _0x5acad8 = _0x3c2b92?.imageMessage;
  const _0x4c07f1 = _0x3c2b92?.videoMessage;
  const _0x48189a = _0x3c2b92?.audioMessage;
  if (!_0x5acad8 && !_0x4c07f1 && !_0x48189a) {
    await _0x4ebdfa("❌");
    return _0x55c87e("❌ Please reply to an image, video, or audio/voice note.");
  }
  await _0x4ebdfa("⏳");
  try {
    const _0xd72f8f = await _0x5be67c.groupMetadata(_0x422710);
    let _0x37f37b = _0xd72f8f.participants || [];
    if (_0x200225 === "votagadmin") {
      _0x37f37b = _0x37f37b.filter(_0x77eb49 => _0x77eb49.admin === "admin" || _0x77eb49.admin === "superadmin");
    } else if (_0x200225 === "votagnotadmin") {
      _0x37f37b = _0x37f37b.filter(_0x510f8a => !_0x510f8a.admin);
    }
    const _0x1679d4 = _0x5be67c.user?.lid || "";
    const _0x2f6992 = _0x5be67c.user?.id || "";
    const _0x1c4a7c = [_0x1679d4.split("@")[0], _0x2f6992.split("@")[0]].filter(Boolean);
    _0x37f37b = _0x37f37b.filter(_0x566703 => {
      const _0x5572ed = _0x566703.id.split("@")[0].split(":")[0];
      return !_0x1c4a7c.includes(_0x5572ed);
    });
    if (!_0x37f37b.length) {
      await _0x4ebdfa("❌");
      return _0x55c87e("❌ No matching participants found.");
    }
    const _0x3c7137 = _0x37f37b.map(_0xdd2df => _0xdd2df.id);
    let _0x2a7766 = false;
    if (_0x5acad8) {
      const _0x129e39 = await downloadVO(_0x5acad8, "image");
      await _0x5be67c.sendMessage(_0x422710, {
        image: _0x129e39,
        caption: _0x3d7c2a || _0x5acad8.caption || "",
        viewOnce: true,
        mentions: _0x3c7137
      }, {
        quoted: _0x422710 === _0x16aa54 ? _0x1b2fc3 : undefined
      });
      _0x2a7766 = true;
    } else if (_0x4c07f1) {
      const _0x54808a = await downloadVO(_0x4c07f1, "video");
      await _0x5be67c.sendMessage(_0x422710, {
        video: _0x54808a,
        caption: _0x3d7c2a || _0x4c07f1.caption || "",
        viewOnce: true,
        mentions: _0x3c7137
      }, {
        quoted: _0x422710 === _0x16aa54 ? _0x1b2fc3 : undefined
      });
      _0x2a7766 = true;
    } else if (_0x48189a) {
      const _0x17090e = await downloadVO(_0x48189a, "audio");
      await _0x5be67c.sendMessage(_0x422710, {
        audio: _0x17090e,
        mimetype: _0x48189a.mimetype || "audio/ogg; codecs=opus",
        ptt: _0x48189a.ptt || false,
        viewOnce: true,
        mentions: _0x3c7137
      }, {
        quoted: _0x422710 === _0x16aa54 ? _0x1b2fc3 : undefined
      });
      _0x2a7766 = true;
    }
    if (!_0x2a7766) {
      await _0x4ebdfa("❌");
      return _0x55c87e("❌ Could not extract media.");
    }
    await _0x4ebdfa("✅");
    setTimeout(() => {
      _0x5be67c.sendMessage(_0x16aa54, {
        react: {
          text: "",
          key: _0x1b2fc3.key
        }
      }).catch(() => {});
    }, 3000);
    let _0x501f5f = "all members";
    if (_0x200225 === "votagadmin") {
      _0x501f5f = "admins";
    } else if (_0x200225 === "votagnotadmin") {
      _0x501f5f = "non-admins";
    }
    return _0x55c87e("✅ View-once sent to *" + _0x37f37b.length + "* " + _0x501f5f + " (silent mention).");
  } catch (_0x269134) {
    console.error("[" + _0x200225.toUpperCase() + "]", _0x269134.message);
    await _0x4ebdfa("❌");
    return _0x55c87e("❌ Failed: " + _0x269134.message);
  }
};