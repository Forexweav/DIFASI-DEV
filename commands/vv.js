'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  jidToNum
} = require("../lib/utils");
const {
  getViewOnce
} = require("../lib/messageStore");
const config = require("../config");
const defaults = require("../defaults");
const fs = require("fs");
const botName = config.botName || defaults.botName || "DIFASI BOT";
const MAX_MEDIA_BYTES = 52428800;
function getContextInfo(_0x318e88) {
  let _0x1ce528 = _0x318e88?.message || _0x318e88;
  for (let _0x1a3b0c = 0; _0x1a3b0c < 8 && _0x1ce528; _0x1a3b0c++) {
    for (const _0x2248b3 of Object.values(_0x1ce528)) {
      if (_0x2248b3?.contextInfo) {
        return _0x2248b3.contextInfo;
      }
    }
    _0x1ce528 = _0x1ce528.ephemeralMessage?.message || _0x1ce528.viewOnceMessage?.message || _0x1ce528.viewOnceMessageV2?.message || _0x1ce528.viewOnceMessageV2Extension?.message || null;
  }
  return null;
}
function inspectQuotedMessage(_0x31a66d) {
  let _0x15f338 = _0x31a66d;
  let _0x3ed6a9 = false;
  for (let _0x9d6c33 = 0; _0x9d6c33 < 10 && _0x15f338; _0x9d6c33++) {
    if (_0x15f338.viewOnceMessage || _0x15f338.viewOnceMessageV2 || _0x15f338.viewOnceMessageV2Extension) {
      _0x3ed6a9 = true;
    }
    if (_0x15f338.viewOnceMessage?.message) {
      _0x15f338 = _0x15f338.viewOnceMessage.message;
      continue;
    }
    if (_0x15f338.viewOnceMessageV2?.message) {
      _0x15f338 = _0x15f338.viewOnceMessageV2.message;
      continue;
    }
    if (_0x15f338.viewOnceMessageV2Extension?.message) {
      _0x15f338 = _0x15f338.viewOnceMessageV2Extension.message;
      continue;
    }
    if (_0x15f338.ephemeralMessage?.message) {
      _0x15f338 = _0x15f338.ephemeralMessage.message;
      continue;
    }
    break;
  }
  let _0x4af885 = null;
  let _0x1cdde0 = null;
  if (_0x15f338?.imageMessage) {
    _0x4af885 = "image";
    _0x1cdde0 = _0x15f338.imageMessage;
  } else if (_0x15f338?.videoMessage) {
    _0x4af885 = "video";
    _0x1cdde0 = _0x15f338.videoMessage;
  } else if (_0x15f338?.audioMessage) {
    _0x4af885 = "audio";
    _0x1cdde0 = _0x15f338.audioMessage;
  }
  if (_0x1cdde0?.viewOnce === true) {
    _0x3ed6a9 = true;
  }
  return {
    isViewOnce: _0x3ed6a9,
    type: _0x4af885,
    media: _0x1cdde0,
    caption: _0x1cdde0?.caption || ""
  };
}
async function downloadMedia(_0x3f7d57, _0x26e877) {
  const _0x4daf36 = await downloadContentFromMessage(_0x3f7d57, _0x26e877);
  const _0x202c7a = [];
  let _0x3d198f = 0;
  for await (const _0x1367ec of _0x4daf36) {
    _0x3d198f += _0x1367ec.length;
    if (_0x3d198f > MAX_MEDIA_BYTES) {
      throw new Error("MEDIA_TOO_LARGE");
    }
    _0x202c7a.push(_0x1367ec);
  }
  return Buffer.concat(_0x202c7a);
}
module.exports = async _0x379248 => {
  const {
    sock: _0x545732,
    msg: _0x1cbc66,
    jid: _0x3352ba,
    sender: _0x25354e,
    reply: _0x467445,
    command: _0x34333f,
    isSudo: _0x5bfd21,
    quoted: _0x43ddb1
  } = _0x379248;
  const _0x1f6436 = _0x34333f.includes("2");
  const _0x291d33 = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
  const _0xc4b900 = _0x1f6436 ? _0x291d33 : _0x3352ba;
  const _0x550c0f = async _0x138d60 => {
    if (_0x1f6436) {
      await _0x545732.sendMessage(_0x291d33, {
        text: _0x138d60
      }).catch(() => {});
    } else {
      await _0x467445(_0x138d60);
    }
  };
  if (!_0x5bfd21) {
    if (!_0x1f6436) {
      return _0x467445("❌ Only owner/sudo can use this command!");
    }
    return;
  }
  const _0x2d633a = getContextInfo(_0x1cbc66);
  const _0x234334 = _0x43ddb1?.message || _0x2d633a?.quotedMessage;
  if (!_0x234334) {
    return _0x550c0f("❌ Reply to a view-once message!\n_Usage: " + _0x34333f + " (reply to view-once)_");
  }
  const _0x416db7 = _0x43ddb1?.stanzaId || _0x2d633a?.stanzaId;
  let _0x2ab7b5 = null;
  let _0x59d91b = null;
  let _0x282c2a = "";
  let _0x1c17e7 = null;
  let _0x4f67bc = false;
  if (_0x416db7) {
    try {
      const _0x566ba9 = getViewOnce(_0x416db7);
      if (_0x566ba9 && _0x566ba9.media_path && fs.existsSync(_0x566ba9.media_path)) {
        _0x2ab7b5 = fs.readFileSync(_0x566ba9.media_path);
        _0x59d91b = _0x566ba9.media_type;
        _0x282c2a = _0x566ba9.caption || "";
        _0x1c17e7 = _0x566ba9.mimetype;
        _0x4f67bc = _0x566ba9.ptt === 1 || _0x566ba9.ptt === true;
        console.log("✅ VV: Found media on disk!");
      }
    } catch (_0x19c328) {
      console.error("⚠️ VV: DB read failed, falling back to WhatsApp download:", _0x19c328.message);
    }
  }
  if (!_0x2ab7b5) {
    const _0x3edc95 = inspectQuotedMessage(_0x234334);
    if (!_0x3edc95.isViewOnce || !_0x3edc95.type || !_0x3edc95.media) {
      return _0x550c0f("❌ The replied message is not a supported view-once message (or was not cached)!");
    }
    _0x59d91b = _0x3edc95.type;
    _0x282c2a = _0x3edc95.caption;
    _0x1c17e7 = _0x3edc95.media.mimetype;
    _0x4f67bc = _0x3edc95.media.ptt === true;
    try {
      _0x2ab7b5 = await downloadMedia(_0x3edc95.media, _0x59d91b);
    } catch (_0x19c1cf) {
      const _0x52a0e0 = _0x19c1cf.message === "MEDIA_TOO_LARGE" ? "❌ Media exceeds the 50 MB limit." : "❌ Failed to reveal: " + _0x19c1cf.message;
      return _0x550c0f(_0x52a0e0);
    }
  }
  try {
    if (_0x1f6436) {
      const _0x32fc71 = jidToNum(_0x25354e || _0x2d633a?.participant || "");
      const _0x4dc737 = _0x25354e || _0x2d633a?.participant;
      await _0x545732.sendMessage(_0x291d33, {
        text: "👁️ *VIEW ONCE CAPTURED*\n👤 *From:* " + (_0x32fc71 ? "@" + _0x32fc71 : "Unknown") + "\n💬 *Chat:* " + _0x3352ba,
        mentions: _0x4dc737 ? [_0x4dc737] : []
      });
    }
    const _0x2b7715 = {
      [_0x59d91b]: _0x2ab7b5,
      mimetype: _0x1c17e7 || (_0x59d91b === "image" ? "image/jpeg" : _0x59d91b === "video" ? "video/mp4" : "audio/ogg; codecs=opus")
    };
    if (_0x59d91b === "image" || _0x59d91b === "video") {
      _0x2b7715.caption = _0x282c2a || (_0x1f6436 ? "" : "Powered by " + botName + " 🔥");
    } else if (_0x59d91b === "audio") {
      _0x2b7715.ptt = _0x4f67bc;
    }
    await _0x545732.sendMessage(_0xc4b900, _0x2b7715, {
      quoted: _0x1f6436 ? undefined : _0x1cbc66,
      mediaUploadTimeoutMs: 120000
    });
  } catch (_0x55a6be) {
    await _0x550c0f("❌ Failed to send: " + _0x55a6be.message);
  }
};