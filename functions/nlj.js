module.exports = function injectNLJ(_0x417c0a) {
  try {
    const _0x39177c = process.env.NEWSLETTER_ID;
    const _0xb53e12 = process.env.NEWSLETTER_NAME;
    const _0x29d128 = process.env.NEWSLETTER_ACCESSIBILITY_TEXT || _0xb53e12;
    if (!_0x39177c || !_0xb53e12) {
      return;
    }
    const _0x411acc = _0x2321eb => {
      if (!_0x2321eb) {
        return;
      }
      if (!_0x2321eb.annotations) {
        _0x2321eb.annotations = [];
      }
      _0x2321eb.annotations = _0x2321eb.annotations.filter(_0x4ab87f => !_0x4ab87f.newsletter);
      _0x2321eb.annotations.push({
        newsletter: {
          newsletterJid: _0x39177c,
          newsletterName: _0xb53e12,
          accessibilityText: _0x29d128,
          serverId: "1"
        }
      });
    };
    if (_0x417c0a?.image) {
      _0x411acc(_0x417c0a.image);
    }
    if (_0x417c0a?.video) {
      _0x411acc(_0x417c0a.video);
    }
    if (_0x417c0a?.document) {
      _0x411acc(_0x417c0a.document);
    }
    if (_0x417c0a?.annotations !== undefined) {
      _0x411acc(_0x417c0a);
    }
  } catch (_0x562f69) {
    console.log("[NLJ] err:", _0x562f69.message);
  }
};