module.exports = async _0x2d80dc => {
  const {
    sock: _0x1f177c,
    jid: _0x39edd7,
    isSudo: _0x28b05b,
    args: _0x43e86e,
    fromGroup: _0x1cdbaf,
    prefix: _0x24e250,
    command: _0x1081ce,
    reply: _0x57a482
  } = _0x2d80dc;
  if (!_0x28b05b) {
    return _0x57a482("❌ *Access Denied:* Only Sudo/Owner.");
  }
  let _0x6f77ab = null;
  let _0x36a528 = _0x43e86e.join(" ").trim();
  if (_0x1cdbaf) {
    _0x6f77ab = _0x39edd7;
  } else {
    const _0x2d4a96 = _0x36a528.match(/\d+@g\.us/);
    if (_0x2d4a96) {
      _0x6f77ab = _0x2d4a96[0];
      _0x36a528 = _0x36a528.replace(_0x6f77ab, "").trim();
    }
    if (!_0x6f77ab) {
      return _0x57a482("📢 *ALL TAG*\n\n*In Group:*\n" + ("*" + _0x24e250 + _0x1081ce + " [message]*\n") + ("Ex: " + _0x24e250 + _0x1081ce + " Hello guys\n\n") + "*In DM:*\n" + ("*" + _0x24e250 + _0x1081ce + " <groupJid> [message]*\n") + ("Ex: " + _0x24e250 + _0x1081ce + " ******@g.us Hello guys"));
    }
  }
  let _0x553244 = _0x36a528 || "Hello @all";
  if (!_0x553244.toLowerCase().includes("@all")) {
    _0x553244 = _0x553244 + "\n\n@all";
  }
  try {
    await _0x1f177c.sendMessage(_0x6f77ab, {
      text: _0x553244,
      contextInfo: {
        nonJidMentions: 1
      }
    });
    if (!_0x1cdbaf) {
      await _0x57a482("✅ All sent to " + _0x6f77ab);
    }
  } catch (_0x6bb525) {
    await _0x57a482("❌ Failed: " + _0x6bb525.message);
  }
};
module.exports.command = ["all"];