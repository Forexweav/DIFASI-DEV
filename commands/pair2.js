const axios = require("axios");
const PAIR_SITE = "https://vanguardmdpair.onrender.com";
const POLL_INTERVAL = 4000;
const POLL_TIMEOUT = 180000;
const FAQ_URL = "https://faq.whatsapp.com/1317564962315842/?helpref=uf_share";
module.exports = async _0x2ed6c3 => {
  const {
    sock: _0x5b11be,
    msg: _0x4c4e0a,
    jid: _0x4ade93,
    args: _0x4f5449,
    prefix: _0x5cbe1f,
    reply: _0x589883,
    botName: _0x24dcb5,
    config: _0x1d8dad
  } = _0x2ed6c3;
  const _0x19744d = _0x24dcb5 || _0x1d8dad && _0x1d8dad.botName || "DIFASI BOT";
  const _0x4826d7 = (_0x4f5449[0] || "").replace(/[^0-9]/g, "");
  if (!_0x4826d7 || _0x4826d7.length < 9) {
    return _0x589883("❌ Please provide a phone number, e.g. `" + _0x5cbe1f + "pair2 254712345678`");
  }
  const _0x560cb8 = await _0x5b11be.sendMessage(_0x4ade93, {
    text: "⏳ pair2: requesting code for +" + _0x4826d7 + "..."
  }, {
    quoted: _0x4c4e0a
  });
  const _0x3839ff = _0x560cb8.key;
  let _0x4535af;
  try {
    const {
      data: _0x218be3
    } = await axios.post(PAIR_SITE + "/generate-max", {
      phone: _0x4826d7
    }, {
      timeout: 10000
    });
    if (!_0x218be3.success) {
      throw new Error("Failed to start MAX session");
    }
    _0x4535af = _0x218be3.sessionId;
  } catch (_0x4fb90f) {
    await _0x5b11be.sendMessage(_0x4ade93, {
      text: "❌ " + (_0x4fb90f.message || "Cannot reach pairing site."),
      edit: _0x3839ff
    });
    return;
  }
  let _0x352233 = null;
  const _0x558631 = Date.now();
  while (!_0x352233 && Date.now() - _0x558631 < POLL_TIMEOUT) {
    await new Promise(_0x32e110 => setTimeout(_0x32e110, POLL_INTERVAL));
    try {
      const {
        data: _0x584695
      } = await axios.get(PAIR_SITE + "/getcode/" + _0x4535af, {
        timeout: 8000
      });
      if (_0x584695?.code) {
        _0x352233 = _0x584695.code;
        break;
      }
      if (_0x584695?.status === "already_paired") {
        break;
      }
    } catch (_0x543b93) {}
  }
  if (_0x352233) {
    await _0x5b11be.sendMessage(_0x4ade93, {
      text: "✅ Pair Code For +" + _0x4826d7 + " = " + _0x352233 + "\n\n📲 How To Link\n1. Open WhatsApp Settings\n2. Tap Linked Devices\n3. Tap \"Link with phone number\"\n4. Enter the pairing code\n⚠️ Code expires soon.",
      footer: _0x19744d + " | Pairing",
      nativeFlow: [{
        text: "📋 Copy Code",
        copy: _0x352233
      }, {
        text: "❓ WhatsApp FAQ",
        url: FAQ_URL,
        useWebview: true
      }]
    }, {
      quoted: _0x4c4e0a
    });
    try {
      await _0x5b11be.sendMessage(_0x4ade93, {
        text: "",
        edit: _0x3839ff
      });
    } catch (_0x143863) {}
  } else {
    await _0x5b11be.sendMessage(_0x4ade93, {
      text: "⏳ Waiting for you to complete pairing on your phone...",
      edit: _0x3839ff
    });
  }
  let _0x1baf8f = null;
  const _0x1a2d6c = Date.now();
  while (!_0x1baf8f && Date.now() - _0x1a2d6c < POLL_TIMEOUT) {
    await new Promise(_0xbf61aa => setTimeout(_0xbf61aa, POLL_INTERVAL));
    try {
      const {
        data: _0x30d4f6
      } = await axios.get(PAIR_SITE + "/getcreds/" + _0x4535af, {
        timeout: 8000
      });
      if (_0x30d4f6?.success && _0x30d4f6.creds) {
        _0x1baf8f = Buffer.from(_0x30d4f6.creds, "base64");
        break;
      }
    } catch (_0x26a050) {}
  }
  if (!_0x1baf8f) {
    await _0x5b11be.sendMessage(_0x4ade93, {
      text: "❌ Credentials not received within time limit."
    });
    return;
  }
  await _0x5b11be.sendMessage(_0x4ade93, {
    document: _0x1baf8f,
    mimetype: "application/json",
    fileName: "creds.json",
    caption: "✅ Paired successfully, Keep Secure 🔐"
  });
};