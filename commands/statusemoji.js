const config = require("../config");
const defaults = require("../defaults");
const splitGraphemes = _0xa4f9a0 => {
  if (!_0xa4f9a0) {
    return [];
  }
  try {
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      const _0xc5fb1b = new Intl.Segmenter("en", {
        granularity: "grapheme"
      });
      return [..._0xc5fb1b.segment(_0xa4f9a0)].map(_0x3280e7 => _0x3280e7.segment);
    }
  } catch (_0x147e40) {}
  return [..._0xa4f9a0];
};
const hasEmojiProperty = _0x4f68ac => {
  try {
    return /\p{Extended_Pictographic}/u.test(_0x4f68ac) || /\p{Emoji_Presentation}/u.test(_0x4f68ac) || /\p{Emoji}/u.test(_0x4f68ac);
  } catch (_0x2434e4) {
    return false;
  }
};
const analyzeEmoji = _0x2ca558 => {
  if (!_0x2ca558 || typeof _0x2ca558 !== "string") {
    return {
      valid: false,
      reason: "empty input"
    };
  }
  const _0x275deb = _0x2ca558.trim();
  if (!_0x275deb) {
    return {
      valid: false,
      reason: "empty input"
    };
  }
  const _0x4d3a6b = splitGraphemes(_0x275deb).filter(_0x4176d5 => !/^\s+$/.test(_0x4176d5));
  if (_0x4d3a6b.length !== 1) {
    return {
      valid: false,
      reason: "multiple characters or emojis"
    };
  }
  const _0x3bd244 = _0x4d3a6b[0];
  const _0x173a6e = [..._0x3bd244].map(_0x5ca3db => _0x5ca3db.codePointAt(0));
  if (_0x173a6e.includes(8205)) {
    return {
      valid: false,
      reason: "ZWJ sequence"
    };
  }
  if (_0x173a6e.some(_0x2194db => _0x2194db >= 127995 && _0x2194db <= 127999)) {
    return {
      valid: false,
      reason: "skin tone modifier"
    };
  }
  if (_0x173a6e.includes(8419)) {
    return {
      valid: false,
      reason: "keycap sequence"
    };
  }
  if (_0x173a6e.some(_0x14c9a8 => _0x14c9a8 >= 127462 && _0x14c9a8 <= 127487)) {
    return {
      valid: false,
      reason: "flag sequence"
    };
  }
  if (!hasEmojiProperty(_0x3bd244)) {
    return {
      valid: false,
      reason: "not a valid emoji"
    };
  }
  return {
    valid: true,
    emoji: _0x3bd244
  };
};
module.exports = async _0x2ef507 => {
  const {
    reply: _0x72e160,
    args: _0x35f2d9,
    isSudo: _0x291abe
  } = _0x2ef507;
  if (!_0x291abe) {
    return _0x72e160("❌ Only sudo/owner can use this command!");
  }
  if (!_0x35f2d9.length) {
    const _0x4d04f7 = (config.statusEmojis || defaults.statusEmojis || []).join(" ");
    return _0x72e160("📍 Current Emojis: " + (_0x4d04f7 || "None") + "\n💡 Usage: .statusemoji 💙 💚 🔥\n⚠️ Max 30 emojis\n❌ No skin tones, ZWJ, flags or keycaps");
  }
  const _0x329fe2 = _0x35f2d9.join(" ").trim();
  const _0x42668a = splitGraphemes(_0x329fe2).filter(_0x5b8afd => !/^\s+$/.test(_0x5b8afd));
  const _0x373908 = [];
  const _0x2f4acf = [];
  for (const _0x34cd66 of _0x42668a) {
    const _0x4f442c = analyzeEmoji(_0x34cd66);
    if (_0x4f442c.valid) {
      if (!_0x373908.includes(_0x4f442c.emoji)) {
        _0x373908.push(_0x4f442c.emoji);
      }
    } else {
      _0x2f4acf.push(_0x34cd66 + " (" + _0x4f442c.reason + ")");
    }
  }
  if (!_0x373908.length) {
    return _0x72e160("❌ No valid emojis provided!\n" + (_0x2f4acf.length ? "⚠️ Rejected: " + _0x2f4acf.join(" | ") + "\n" : "") + "💡 Use solo emojis like: 💙 💚 😂 🔥 😍 ❤️\n❌ No skin tones, flags, family emojis or keycaps");
  }
  if (_0x373908.length > 30) {
    return _0x72e160("❌ Maximum 30 emojis allowed!\n✅ Valid: " + _0x373908.join(" ") + "\n" + (_0x2f4acf.length ? "⚠️ Rejected: " + _0x2f4acf.join(" | ") + "\n" : ""));
  }
  config.statusEmojis = _0x373908;
  await _0x72e160("✅ New Emojis: " + _0x373908.join(" ") + "\n" + (_0x2f4acf.length ? "⚠️ Rejected: " + _0x2f4acf.join(" | ") + "\n" : "") + "Bot will now react to statuses with these emojis");
};