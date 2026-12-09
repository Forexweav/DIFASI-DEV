'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
module.exports = async _0x3aafc1 => {
  const {
    sock: _0x40d303,
    msg: _0x26710f,
    jid: _0x357b42,
    quoted: _0x5694b1,
    reply: _0x3e5777,
    react: _0x2ec6e9,
    prefix: _0x429c82,
    command: _0x3ec364
  } = _0x3aafc1;
  const _0x459854 = _0x429c82 === "none" || _0x429c82 === "" || _0x429c82 == null ? "" : _0x429c82;
  const _0x145fcb = "" + _0x459854 + _0x3ec364;
  if (!_0x5694b1 || !_0x5694b1.message) {
    return _0x3e5777("📥 *Save Group Status*\n\nReply to a group status with `" + _0x145fcb + "` to save it.");
  }
  let _0x2ee7b8 = _0x5694b1.message;
  if (_0x2ee7b8.groupStatusMessageV2?.message) {
    _0x2ee7b8 = _0x2ee7b8.groupStatusMessageV2.message;
  }
  const _0x4b4c6d = Object.keys(_0x2ee7b8)[0];
  if (_0x4b4c6d === "extendedTextMessage" || _0x4b4c6d === "conversation") {
    const _0x1349e7 = _0x2ee7b8.conversation || _0x2ee7b8.extendedTextMessage?.text;
    if (!_0x1349e7) {
      return _0x3e5777("❌ Empty text status.");
    }
    await _0x2ec6e9("✅");
    return _0x3e5777("📝 *Saved Text Status:*\n\n" + _0x1349e7);
  }
  if (!["imageMessage", "videoMessage", "audioMessage"].includes(_0x4b4c6d)) {
    return _0x3e5777("❌ Not a supported status type (Image, Video, Audio, Text).");
  }
  await _0x2ec6e9("⏳");
  try {
    const _0x5174fd = _0x2ee7b8[_0x4b4c6d];
    const _0x16e5ae = _0x4b4c6d.replace("Message", "");
    const _0x1c714c = await downloadContentFromMessage(_0x5174fd, _0x16e5ae);
    const _0x59d9cb = [];
    for await (const _0x23d21f of _0x1c714c) {
      _0x59d9cb.push(_0x23d21f);
    }
    const _0x16c151 = Buffer.concat(_0x59d9cb);
    if (!_0x16c151.length) {
      throw new Error("Empty buffer — status may have expired");
    }
    const _0x18d8ee = _0x5174fd.caption || "";
    if (_0x4b4c6d === "imageMessage") {
      await _0x40d303.sendMessage(_0x357b42, {
        image: _0x16c151,
        caption: _0x18d8ee || "🖼️ *Saved Image Status*"
      }, {
        quoted: _0x26710f
      });
    } else if (_0x4b4c6d === "videoMessage") {
      await _0x40d303.sendMessage(_0x357b42, {
        video: _0x16c151,
        caption: _0x18d8ee || "🎥 *Saved Video Status*"
      }, {
        quoted: _0x26710f
      });
    } else {
      await _0x40d303.sendMessage(_0x357b42, {
        audio: _0x16c151,
        mimetype: "audio/mp4",
        ptt: _0x5174fd.ptt || false
      }, {
        quoted: _0x26710f
      });
    }
    await _0x2ec6e9("✅");
    setTimeout(() => {
      _0x40d303.sendMessage(_0x357b42, {
        react: {
          text: "",
          key: _0x26710f.key
        }
      }).catch(() => {});
    }, 3000);
  } catch (_0x1b6cc3) {
    console.error("[SAVEGS]", _0x1b6cc3.message);
    await _0x2ec6e9("❌");
    return _0x3e5777("❌ Failed to save status.\n\n" + ("_Reason: " + _0x1b6cc3.message + "_\n\n") + "💡 Statuses expire after 24 hours.");
  }
};