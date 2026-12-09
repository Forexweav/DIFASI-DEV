'use strict';

function unwrapMessage(_0x30534e) {
  if (!_0x30534e) {
    return null;
  }
  if (_0x30534e.ephemeralMessage) {
    return unwrapMessage(_0x30534e.ephemeralMessage.message);
  }
  if (_0x30534e.viewOnceMessage) {
    return unwrapMessage(_0x30534e.viewOnceMessage.message);
  }
  if (_0x30534e.viewOnceMessageV2) {
    return unwrapMessage(_0x30534e.viewOnceMessageV2.message);
  }
  if (_0x30534e.viewOnceMessageV2Extension) {
    return unwrapMessage(_0x30534e.viewOnceMessageV2Extension.message);
  }
  if (_0x30534e.documentWithCaptionMessage) {
    return unwrapMessage(_0x30534e.documentWithCaptionMessage.message);
  }
  if (_0x30534e.groupStatusMessageV2) {
    return unwrapMessage(_0x30534e.groupStatusMessageV2.message);
  }
  return _0x30534e;
}
module.exports = async _0x194d5a => {
  const {
    reply: _0x3a57fb,
    quoted: _0x1ce5e7,
    msg: _0x1b59b0,
    prefix: _0x1528da,
    command: _0x200adf
  } = _0x194d5a;
  const _0x45425d = _0x1528da === "none" || _0x1528da === "" || _0x1528da == null ? "" : _0x1528da;
  const _0x3562ee = "" + _0x45425d + _0x200adf;
  const _0x12456f = _0x1ce5e7?.message || _0x1b59b0.message;
  if (!_0x12456f) {
    return _0x3a57fb("🔁 *Forward Score*\n\nReply to a message with `" + _0x3562ee + "` to check its forwarding count.");
  }
  try {
    const _0x12d4b6 = unwrapMessage(_0x12456f);
    if (!_0x12d4b6) {
      throw new Error("Could not read message content.");
    }
    const _0x45bb00 = Object.keys(_0x12d4b6)[0];
    if (!_0x45bb00) {
      throw new Error("Unknown message type.");
    }
    const _0x3e4a3c = _0x12d4b6[_0x45bb00]?.contextInfo || {};
    const _0x4d1b1d = _0x3e4a3c.forwardingScore || 0;
    const _0x156b10 = _0x3e4a3c.isForwarded || false;
    if (_0x4d1b1d === 0 && !_0x156b10) {
      return _0x3a57fb("🔁 *Forward Score*\n\n📩 *Raw Score:* 0\n_This message has never been forwarded._");
    }
    let _0x3e5058 = "";
    let _0x524117 = "";
    if (_0x4d1b1d > 0 && _0x4d1b1d < 5) {
      _0x3e5058 = "Forwarded " + _0x4d1b1d + " time" + (_0x4d1b1d > 1 ? "s" : "");
    } else if (_0x4d1b1d >= 5 && _0x4d1b1d < 127) {
      _0x3e5058 = "Frequently Forwarded (Viral) 🚀";
    } else if (_0x4d1b1d === 127) {
      _0x3e5058 = "Legendary Status (127+) 🌍";
      _0x524117 = "\n_Note: WhatsApp caps the tracker at 127. This has been forwarded thousands of times._";
    } else {
      _0x3e5058 = "Forwarded " + _0x4d1b1d + " times";
    }
    const _0x4f1e3b = "🔥".repeat(Math.min(Math.ceil(_0x4d1b1d / 2), 5));
    return _0x3a57fb("🔁 *Forward Score*\n\n" + ("📩 *Raw Score:* " + _0x4d1b1d + "\n") + ("🏷️ *Status:* " + _0x3e5058 + " " + _0x4f1e3b + _0x524117));
  } catch (_0x4bf1a2) {
    console.error("[FORWARDSCORE]", _0x4bf1a2.message);
    return _0x3a57fb("❌ Failed to read forward score: " + _0x4bf1a2.message);
  }
};