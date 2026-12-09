const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const config = require("../config");
const defaults = require("../defaults");
const downloadMedia = async (_0x6ec23b, _0x4f9413) => {
  const _0x4af17f = await downloadContentFromMessage(_0x6ec23b, _0x4f9413);
  let _0x5337e6 = Buffer.from([]);
  for await (const _0x1c2cd7 of _0x4af17f) {
    _0x5337e6 = Buffer.concat([_0x5337e6, _0x1c2cd7]);
  }
  return _0x5337e6;
};
module.exports = async _0x3253d6 => {
  const {
    reply: _0x579577,
    sock: _0x515371,
    jid: _0x37b6f5,
    quoted: _0x5844cb,
    command: _0x5ad203,
    isSudo: _0x4185cc
  } = _0x3253d6;
  if (!_0x4185cc) {
    return _0x579577("❌ Only owner/sudo can use this command!");
  }
  if (!_0x5844cb) {
    return _0x579577(_0x5ad203 === "fetch2" ? "❌ Reply to a status to fetch it to inbox!\n_Usage: .fetch2 (reply to status)_" : "❌ Reply to a status to fetch it!\n_Usage: .fetch (reply to status)_");
  }
  const _0x3f7148 = _0x5844cb.message;
  if (!_0x3f7148) {
    return _0x579577("❌ Could not read the replied message!");
  }
  const _0x3cb8f8 = _0x3f7148.imageMessage;
  const _0x167f37 = _0x3f7148.videoMessage;
  const _0x5e4cef = _0x3f7148.audioMessage;
  const _0xb6b19c = _0x3f7148.conversation || _0x3f7148.extendedTextMessage?.text;
  const _0x1f35ef = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
  const _0x4f53c2 = _0x5ad203 === "fetch2" ? _0x1f35ef : _0x37b6f5;
  const _0x4c4fbf = config.botName || defaults.botName || "DIFASI BOT";
  try {
    if (_0x3cb8f8) {
      const _0x375026 = await downloadMedia(_0x3cb8f8, "image");
      await _0x515371.sendMessage(_0x4f53c2, {
        image: _0x375026,
        caption: _0x3cb8f8.caption || "> *" + _0x4c4fbf + " is on Fire* 🔥",
        mimetype: "image/jpeg"
      });
    } else if (_0x167f37) {
      const _0x548ded = await downloadMedia(_0x167f37, "video");
      await _0x515371.sendMessage(_0x4f53c2, {
        video: _0x548ded,
        caption: _0x167f37.caption || "> *" + _0x4c4fbf + " is on Fire* 🔥",
        mimetype: "video/mp4"
      });
    } else if (_0x5e4cef) {
      const _0x212086 = await downloadMedia(_0x5e4cef, "audio");
      await _0x515371.sendMessage(_0x4f53c2, {
        audio: _0x212086,
        mimetype: _0x5e4cef.mimetype || "audio/ogg; codecs=opus",
        ptt: _0x5e4cef.ptt || false
      });
    } else if (_0xb6b19c) {
      await _0x515371.sendMessage(_0x4f53c2, {
        text: _0xb6b19c || "> *" + _0x4c4fbf + " is on Fire* 🔥"
      });
    } else {
      await _0x579577("❌ Unsupported status type!");
    }
  } catch (_0x5d9b8b) {
    await _0x579577("❌ Failed to fetch status: " + _0x5d9b8b.message);
  }
};