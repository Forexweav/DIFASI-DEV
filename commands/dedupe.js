module.exports = async _0x16164 => {
  const {
    sock: _0xd3e817,
    msg: _0x2b6ea9,
    jid: _0x17c0ea,
    quoted: _0x3fd7ad,
    isSudo: _0x375a25,
    reply: _0x2bc7fe,
    prefix: _0x4d0adf
  } = _0x16164;
  if (!_0x375a25) {
    return _0x2bc7fe("❌ Only owner/sudo can use this command!");
  }
  if (!_0x3fd7ad?.message) {
    return _0x2bc7fe("📌 *Usage:* Reply to a message with `" + _0x4d0adf + "dedupe`\n_To Dump the full JSON structure of that message._");
  }
  try {
    const _0x55001c = _0x3fd7ad.message;
    const _0x546a7e = JSON.stringify(_0x55001c, null, 2);
    const _0x54f7cf = Buffer.byteLength(_0x546a7e, "utf8");
    if (_0x54f7cf > 3000) {
      const _0xc840ef = Buffer.from(_0x546a7e, "utf8");
      await _0xd3e817.sendMessage(_0x17c0ea, {
        document: _0xc840ef,
        fileName: "content.json",
        mimetype: "application/json",
        caption: "📄 *Message JSON* "
      }, {
        quoted: _0x2b6ea9
      });
    } else {
      await _0x2bc7fe("```json\n" + _0x546a7e + "\n```");
    }
  } catch (_0x1bcc81) {
    console.error("dedupe error:", _0x1bcc81);
    await _0x2bc7fe("❌ Failed to stringify the message object. Maybe it contains non‑JSON data.");
  }
};