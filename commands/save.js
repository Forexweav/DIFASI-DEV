'use strict';

const {
  downloadContentFromMessage
} = require("@whiskeysockets/baileys");
const {
  jidToNum
} = require("../lib/utils");
const config = require("../config");
const defaults = require("../defaults");
const botName = config.botName || defaults.botName || "DIFASI BOT";
const downloadMedia = async (_0x258713, _0x2bd47f) => {
  const _0x93437b = await downloadContentFromMessage(_0x258713, _0x2bd47f);
  let _0x572362 = Buffer.from([]);
  for await (const _0x4c461c of _0x93437b) {
    _0x572362 = Buffer.concat([_0x572362, _0x4c461c]);
  }
  return _0x572362;
};
module.exports = async _0x1b8707 => {
  const {
    reply: _0x2d4029,
    sock: _0x55cd00,
    jid: _0x481e54,
    quoted: _0x29817b,
    command: _0x231c38,
    isSudo: _0x4647c7,
    msg: _0x11edb2,
    sender: _0x2a2140
  } = _0x1b8707;
  const _0x5e5ae3 = _0x231c38.includes("2");
  const _0x7d2d7 = (config.ownerNumber || defaults.ownerNumber) + "@s.whatsapp.net";
  const _0x255781 = _0x5e5ae3 ? _0x7d2d7 : _0x481e54;
  const _0x1c5e53 = async _0x5514ef => {
    if (_0x5e5ae3) {
      await _0x55cd00.sendMessage(_0x7d2d7, {
        text: _0x5514ef
      }).catch(() => {});
    } else {
      await _0x2d4029(_0x5514ef);
    }
  };
  if (!_0x4647c7) {
    if (!_0x5e5ae3) {
      return _0x2d4029("❌ Only owner/sudo can use this command!");
    }
    return;
  }
  if (!_0x29817b) {
    return _0x1c5e53("❌ Reply to a status to save it!\n_Usage: " + _0x231c38 + " (reply to status)_");
  }
  const _0x249e53 = _0x29817b.message;
  if (!_0x249e53) {
    return _0x1c5e53("❌ Could not read the replied message!");
  }
  let _0x493042 = _0x249e53;
  if (_0x493042.groupStatusMessageV2?.message) {
    _0x493042 = _0x493042.groupStatusMessageV2.message;
  }
  const _0x1916a0 = _0x493042.imageMessage;
  const _0x164862 = _0x493042.videoMessage;
  const _0x13bf73 = _0x493042.audioMessage;
  const _0x6e39f9 = _0x493042.conversation || _0x493042.extendedTextMessage?.text;
  try {
    if (_0x5e5ae3) {
      const _0x46361b = _0x29817b.sender || _0x2a2140 || "";
      const _0x18c36e = jidToNum(_0x46361b);
      const _0x48f930 = _0x46361b;
      await _0x55cd00.sendMessage(_0x7d2d7, {
        text: "💾 *STATUS SAVED*\n👤 *From:* " + (_0x18c36e ? "@" + _0x18c36e : "Unknown") + "\n💬 *Chat:* " + _0x481e54,
        mentions: _0x48f930 ? [_0x48f930] : []
      });
    }
    if (_0x1916a0) {
      const _0x194c76 = await downloadMedia(_0x1916a0, "image");
      await _0x55cd00.sendMessage(_0x255781, {
        image: _0x194c76,
        caption: _0x1916a0.caption || (_0x5e5ae3 ? "" : "> *" + botName + " is on Fire* 🔥"),
        mimetype: "image/jpeg"
      }, {
        quoted: _0x5e5ae3 ? undefined : _0x11edb2
      });
    } else if (_0x164862) {
      const _0x120d4b = await downloadMedia(_0x164862, "video");
      await _0x55cd00.sendMessage(_0x255781, {
        video: _0x120d4b,
        caption: _0x164862.caption || (_0x5e5ae3 ? "" : "> *" + botName + " is on Fire* 🔥"),
        mimetype: "video/mp4"
      }, {
        quoted: _0x5e5ae3 ? undefined : _0x11edb2
      });
    } else if (_0x13bf73) {
      const _0x1ba7ab = await downloadMedia(_0x13bf73, "audio");
      await _0x55cd00.sendMessage(_0x255781, {
        audio: _0x1ba7ab,
        mimetype: _0x13bf73.mimetype || "audio/ogg; codecs=opus",
        ptt: _0x13bf73.ptt || false
      }, {
        quoted: _0x5e5ae3 ? undefined : _0x11edb2
      });
    } else if (_0x6e39f9) {
      await _0x55cd00.sendMessage(_0x255781, {
        text: _0x6e39f9 || (_0x5e5ae3 ? "" : "> *" + botName + " is on Fire* 🔥")
      }, {
        quoted: _0x5e5ae3 ? undefined : _0x11edb2
      });
    } else {
      await _0x1c5e53("❌ Unsupported status type!");
    }
  } catch (_0x34b317) {
    await _0x1c5e53("❌ Failed to save status: " + _0x34b317.message);
  }
};