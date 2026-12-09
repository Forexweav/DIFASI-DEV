'use strict';

const {
  resolveTarget
} = require("../lib/resolveTarget");
module.exports = async _0x5eb45c => {
  const {
    sock: _0x491699,
    jid: _0x120d42,
    msg: _0x109437,
    reply: _0x5e9ac8,
    args = []
  } = _0x5eb45c;
  let _0x56c964 = _0x120d42;
  let _0x1424d9 = "this chat";
  if (args[0] && args[0].endsWith("@g.us")) {
    _0x56c964 = args[0];
    _0x1424d9 = _0x56c964.split("@")[0];
  } else if (args[0] && args[0].replace(/\D/g, "").length >= 7) {
    const _0x268e40 = await resolveTarget(args, null, _0x109437, _0x491699, _0x120d42);
    if (_0x268e40 && _0x268e40.jid) {
      _0x56c964 = _0x268e40.realJid || _0x268e40.jid;
      _0x1424d9 = _0x268e40.num || _0x56c964.split("@")[0];
    } else {
      return _0x5e9ac8("❌ Could not resolve that phone number. Make sure it is correct.");
    }
  }
  if (_0x56c964 !== _0x120d42) {
    await _0x5e9ac8("✈️ *Sending heart animation to:* " + _0x1424d9);
  }
  const _0x362751 = ["🤍", "🩶", "🖤", "🤎", "🧡", "💛", "💚", "🩵", "💙", "💜", "🩷", "💓", "💗", "💖", "💘", "💝", "💟", "💕", "💞", "❣️", "❤️", "❤️‍🔥", "❤️‍🩹", "🫀", "🫶", "💌", "💋"];
  try {
    const _0x5228ef = await _0x491699.sendMessage(_0x56c964, {
      text: _0x362751[0]
    }, {
      quoted: _0x56c964 === _0x120d42 ? _0x109437 : undefined
    });
    for (let _0x41b325 = 1; _0x41b325 < _0x362751.length; _0x41b325++) {
      await new Promise(_0x10df0b => setTimeout(_0x10df0b, 600));
      await _0x491699.sendMessage(_0x56c964, {
        text: _0x362751[_0x41b325],
        edit: _0x5228ef.key
      }).catch(() => {});
    }
    await new Promise(_0x5641f7 => setTimeout(_0x5641f7, 600));
    await _0x491699.sendMessage(_0x56c964, {
      text: "❤️‍🔥 ❤️‍🔥",
      edit: _0x5228ef.key
    }).catch(() => {});
  } catch (_0x1a96e7) {
    console.error("[HEART_CMD]", _0x1a96e7.message);
    if (_0x56c964 !== _0x120d42) {
      return _0x5e9ac8("❌ Failed to send. Make sure the bot is in that group or the number is valid.");
    }
  }
};